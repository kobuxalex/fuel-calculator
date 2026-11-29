const DB_NAME = 'FuelLogDB';
const DB_VERSION = 1;
const LS_MIRROR_KEY = 'fuellog_state_v1';

const DEFAULT_VEHICLE = {
  id: 'veh-default',
  name: 'Choose Vehicle',
  make: '',
  model: '',
  engine: '',
  baseFuel: 'Βενζίνη',
  bodyType: 'hatchback',
  color: '#007AFF',
  imageUrl: '',
  defaultGrade: 'Απλό',
  defaultKmMode: 'odometer',
  isUnconfigured: true,
  createdAt: new Date().toISOString()
};

const DEFAULT_STATE = {
  vehicles: [DEFAULT_VEHICLE],
  fillups: [],
  settings: {
    activeVehicleId: DEFAULT_VEHICLE.id,
    theme: 'auto',
    lang: 'en',
    iosHintDismissed: false
  }
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function openIDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('app_state')) {
        db.createObjectStore('app_state');
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

function readFromIDB(db) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('app_state', 'readonly');
    const store = tx.objectStore('app_state');
    const req = store.get('root');
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

function writeToIDB(db, state) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('app_state', 'readwrite');
    const store = tx.objectStore('app_state');
    const req = store.put(state, 'root');
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

function normalizeBaseFuel(raw) {
  const s = String(raw || '').toLowerCase();
  if (s.includes('diesel') || s.includes('πετρέλαιο')) return 'Diesel';
  if (s.includes('lpg') || s.includes('υγραέριο')) return 'LPG';
  return 'Βενζίνη';
}

export function normalizeState(raw) {
  const state = clone(DEFAULT_STATE);
  if (!raw || typeof raw !== 'object') return state;

  if (Array.isArray(raw.vehicles) && raw.vehicles.length > 0) {
    state.vehicles = raw.vehicles.map((v) => ({
      id: String(v.id || generateId('veh')),
      name: String(v.name || 'Όχημα').trim(),
      make: String(v.make || '').trim(),
      model: String(v.model || '').trim(),
      engine: String(v.engine || '').trim(),
      baseFuel: normalizeBaseFuel(v.baseFuel || v.defaultFuelType),
      bodyType: String(v.bodyType || 'hatchback'),
      color: String(v.color || '#10b981'),
      imageUrl: String(v.imageUrl || ''),
      defaultGrade: v.defaultGrade === 'Σούπερ' ? 'Σούπερ' : 'Απλό',
      defaultKmMode: v.defaultKmMode === 'trip' ? 'trip' : 'odometer',
      isUnconfigured: Boolean(v.isUnconfigured && !v.make && !v.model),
      createdAt: v.createdAt || new Date().toISOString()
    }));
  }

  if (Array.isArray(raw.fillups)) {
    state.fillups = raw.fillups
      .filter((f) => f && typeof f === 'object')
      .map((f) => {
        const legacyFuel = String(f.fuelType || '');
        let fuelGrade = f.fuelGrade;
        if (!fuelGrade) {
          fuelGrade = legacyFuel.includes('100') || legacyFuel.toLowerCase().includes('σούπερ')
            ? 'Σούπερ'
            : 'Απλό';
        }
        return {
          id: String(f.id || generateId('fill')),
          vehicleId: String(f.vehicleId || state.vehicles[0].id),
          date: f.date || new Date().toISOString(),
          amountEur: Number(f.amountEur) || 0,
          liters: Number(f.liters) || 0,
          pricePerLiter: Number(f.pricePerLiter) || 0,
          station: String(f.station || '').trim(),
          fuelType: String(f.fuelType || 'Βενζίνη (Απλό)'),
          fuelGrade: fuelGrade === 'Σούπερ' ? 'Σούπερ' : 'Απλό',
          kmMode: f.kmMode === 'trip' ? 'trip' : 'odometer',
          odometerKm: f.odometerKm != null && f.odometerKm !== '' ? Number(f.odometerKm) : null,
          tripKm: f.tripKm != null && f.tripKm !== '' ? Number(f.tripKm) : null,
          fullTank: f.fullTank !== false,
          notes: String(f.notes || '').trim(),
          createdAt: f.createdAt || new Date().toISOString(),
          updatedAt: f.updatedAt || new Date().toISOString()
        };
      });
  }

  if (raw.settings && typeof raw.settings === 'object') {
    state.settings = {
      activeVehicleId: state.vehicles.some((v) => v.id === raw.settings.activeVehicleId)
        ? raw.settings.activeVehicleId
        : state.vehicles[0].id,
      theme: ['auto', 'dark', 'light'].includes(raw.settings.theme)
        ? raw.settings.theme
        : 'auto',
      lang: raw.settings.lang === 'el' ? 'el' : 'en',
      iosHintDismissed: Boolean(raw.settings.iosHintDismissed)
    };
  }

  return state;
}

export function generateId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export async function loadState() {
  let idbState = null;
  let lsState = null;

  try {
    const rawLs = localStorage.getItem(LS_MIRROR_KEY);
    if (rawLs) lsState = JSON.parse(rawLs);
  } catch {
    // Ignore localStorage parse errors
  }

  try {
    const db = await openIDB();
    idbState = await readFromIDB(db);
    db.close();
  } catch {
    // Fallback to localStorage
  }

  const chosen = idbState || lsState;
  const normalized = normalizeState(chosen);
  await saveState(normalized);
  return normalized;
}

export async function saveState(state) {
  const normalized = normalizeState(state);
  try {
    localStorage.setItem(LS_MIRROR_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage quota errors in private mode
  }

  try {
    const db = await openIDB();
    await writeToIDB(db, normalized);
    db.close();
  } catch {
    // localStorage mirror already handled
  }
  return normalized;
}

export async function clearAllState({ theme = 'auto', lang = 'en' } = {}) {
  try {
    localStorage.removeItem(LS_MIRROR_KEY);
  } catch {
    // Ignore storage errors
  }

  try {
    const db = await openIDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('app_state', 'readwrite');
      const store = tx.objectStore('app_state');
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch {
    // IndexedDB unavailable or clear failed
  }

  return saveState({
    vehicles: [clone(DEFAULT_VEHICLE)],
    fillups: [],
    settings: {
      activeVehicleId: DEFAULT_VEHICLE.id,
      theme: ['auto', 'dark', 'light'].includes(theme) ? theme : 'auto',
      lang: lang === 'el' ? 'el' : 'en',
      iosHintDismissed: false
    }
  });
}

export function buildExportJSON(state) {
  return JSON.stringify(
    {
      app: 'FuelLog',
      version: 2,
      exportedAt: new Date().toISOString(),
      data: state
    },
    null,
    2
  );
}

export function parseImportJSON(jsonText) {
  const parsed = JSON.parse(jsonText);
  const raw = parsed && parsed.data ? parsed.data : parsed;
  if (!raw || !Array.isArray(raw.fillups)) {
    throw new Error('Μη έγκυρο αρχείο αντιγράφου ασφαλείας.');
  }
  return normalizeState(raw);
}

export function buildExportCSV(enrichedFillups, vehicles) {
  const vehicleMap = new Map(vehicles.map((v) => [v.id, v.name]));
  const headers = [
    'Ημερομηνία',
    'Όχημα',
    'Πρατήριο',
    'Καύσιμο',
    'Ποιότητα',
    'Ποσό (€)',
    'Λίτρα (L)',
    'Τιμή/Λίτρο (€/L)',
    'Οδόμετρο (km)',
    'Απόσταση (km)',
    'Κατανάλωση (L/100km)',
    'Κόστος/100km (€)',
    'Γέμισμα',
    'Σημειώσεις'
  ];

  const escapeCsv = (val) => {
    const str = val == null ? '' : String(val);
    if (/[",\n;]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = enrichedFillups.map((f) => [
    f.date ? f.date.slice(0, 16).replace('T', ' ') : '',
    vehicleMap.get(f.vehicleId) || '',
    f.station || '',
    f.fuelType || '',
    f.fuelGrade || 'Απλό',
    f.amountEur.toFixed(2),
    f.liters.toFixed(2),
    f.pricePerLiter ? f.pricePerLiter.toFixed(3) : '',
    f.odometerKm != null ? f.odometerKm : '',
    f.distanceKm != null ? f.distanceKm.toFixed(1) : '',
    f.litersPer100km != null ? f.litersPer100km.toFixed(2) : '',
    f.costPer100km != null ? f.costPer100km.toFixed(2) : '',
    f.fullTank ? 'Ναι' : 'Μερικό',
    f.notes || ''
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map(escapeCsv).join(','))
    .join('\r\n');

  return '\uFEFF' + csvContent;
}
