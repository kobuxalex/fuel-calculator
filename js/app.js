import {
  loadState,
  saveState,
  generateId,
  buildExportJSON,
  parseImportJSON,
  buildExportCSV
} from './db.js';
import {
  enrichFillups,
  computeSummary,
  computeStationStats,
  computeMonthlyBreakdown,
  getRecentStations
} from './calc.js';
import { renderLineChart, renderBarChart } from './charts.js';
import {
  CAR_CATALOG,
  CAR_COLORS,
  BODY_LABELS,
  getCarIllustrationSvg,
  getBrandLogoUrl,
  fetchCarPhoto,
  searchCarCatalog,
  searchBrandModels,
  findBestEngineIndex
} from './cars-db.js';
import {
  compressImageToDataUrl,
  readFileAsImage,
  recognizeOdometerFromRegion
} from './ocr.js';

const POPULAR_STATIONS = ['Shell', 'EKO', 'BP', 'Aegean', 'Avin', 'Revoil', 'Coral'];

let state = null;
let currentView = 'home';
let currentKmMode = 'odometer';
let currentGrade = 'Απλό';

// Vehicle Picker state
let pickerState = {
  step: 'garage', // 'garage' | 'brands' | 'models' | 'engine' | 'custom'
  brandSearch: '',
  modelSearch: '',
  selectedBrand: null,
  selectedModel: null,
  selectedEngineIdx: 0,
  customEngineName: '',
  customEngineFuel: 'Βενζίνη',
  selectedColor: '#10b981',
  previewPhotoUrl: ''
};

const els = {
  offlineStatus: document.getElementById('offlineStatus'),
  topbarCarMedia: document.getElementById('topbarCarMedia'),
  activeVehicleName: document.getElementById('activeVehicleName'),
  activeVehicleSub: document.getElementById('activeVehicleSub'),
  vehicleSwitchBtn: document.getElementById('vehicleSwitchBtn'),
  iosInstallBanner: document.getElementById('iosInstallBanner'),
  dismissIosBanner: document.getElementById('dismissIosBanner'),

  // Hero & KPIs
  heroConsumption: document.getElementById('heroConsumption'),
  heroCostPer100: document.getElementById('heroCostPer100'),
  heroMeta: document.getElementById('heroMeta'),
  quickAddBtn: document.getElementById('quickAddBtn'),
  kpiMonthEur: document.getElementById('kpiMonthEur'),
  kpiMonthSummary: document.getElementById('kpiMonthSummary'),
  kpiAvgPrice: document.getElementById('kpiAvgPrice'),
  kpiLastOdo: document.getElementById('kpiLastOdo'),
  recentList: document.getElementById('recentList'),

  // Form
  formTitle: document.getElementById('formTitle'),
  cancelEditBtn: document.getElementById('cancelEditBtn'),
  fillupForm: document.getElementById('fillupForm'),
  editingId: document.getElementById('editingId'),
  inputAmount: document.getElementById('inputAmount'),
  inputLiters: document.getElementById('inputLiters'),
  inputPricePerLiter: document.getElementById('inputPricePerLiter'),
  livePricePerLiter: document.getElementById('livePricePerLiter'),
  inputStation: document.getElementById('inputStation'),
  stationChips: document.getElementById('stationChips'),
  kmFieldLabel: document.getElementById('kmFieldLabel'),
  inputKm: document.getElementById('inputKm'),
  odometerCameraInput: document.getElementById('odometerCameraInput'),
  ocrPreviewBox: document.getElementById('ocrPreviewBox'),
  ocrPreviewImg: document.getElementById('ocrPreviewImg'),
  ocrStatusText: document.getElementById('ocrStatusText'),
  ocrCandidateChips: document.getElementById('ocrCandidateChips'),
  reopenCropBtn: document.getElementById('reopenCropBtn'),
  closeOcrBox: document.getElementById('closeOcrBox'),
  kmHint: document.getElementById('kmHint'),
  fuelGradeLabel: document.getElementById('fuelGradeLabel'),
  fuelGradeGroup: document.getElementById('fuelGradeGroup'),
  gradeSimpleBtn: document.getElementById('gradeSimpleBtn'),
  gradeSuperBtn: document.getElementById('gradeSuperBtn'),
  moreOptionsDetails: document.getElementById('moreOptionsDetails'),
  inputFullTank: document.getElementById('inputFullTank'),
  inputDate: document.getElementById('inputDate'),
  inputNotes: document.getElementById('inputNotes'),
  formError: document.getElementById('formError'),
  submitFillupBtn: document.getElementById('submitFillupBtn'),

  // History & Stats
  historyCount: document.getElementById('historyCount'),
  archiveSegment: document.getElementById('archiveSegment'),
  archiveListPane: document.getElementById('archiveListPane'),
  archiveStatsPane: document.getElementById('archiveStatsPane'),
  historySearch: document.getElementById('historySearch'),
  historyGradeFilter: document.getElementById('historyGradeFilter'),
  historyList: document.getElementById('historyList'),

  // Stats
  statAvgCons: document.getElementById('statAvgCons'),
  statAvgPrice: document.getElementById('statAvgPrice'),
  statYearTotal: document.getElementById('statYearTotal'),
  consumptionChart: document.getElementById('consumptionChart'),
  priceChart: document.getElementById('priceChart'),
  monthlyChart: document.getElementById('monthlyChart'),
  stationsList: document.getElementById('stationsList'),

  // Settings
  vehiclesList: document.getElementById('vehiclesList'),
  settingsAddCarBtn: document.getElementById('settingsAddCarBtn'),
  themeGroup: document.getElementById('themeGroup'),
  exportJsonBtn: document.getElementById('exportJsonBtn'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),
  importJsonInput: document.getElementById('importJsonInput'),
  loadDemoBtn: document.getElementById('loadDemoBtn'),
  clearDataBtn: document.getElementById('clearDataBtn'),

  // Modal & Toast
  vehicleModal: document.getElementById('vehicleModal'),
  vehicleModalTitle: document.getElementById('vehicleModalTitle'),
  pickerBackBtn: document.getElementById('pickerBackBtn'),
  closeVehicleModal: document.getElementById('closeVehicleModal'),
  vehicleModalBody: document.getElementById('vehicleModalBody'),
  ocrCropModal: document.getElementById('ocrCropModal'),
  closeOcrCropModal: document.getElementById('closeOcrCropModal'),
  ocrCropStage: document.getElementById('ocrCropStage'),
  ocrCropImg: document.getElementById('ocrCropImg'),
  ocrCropRect: document.getElementById('ocrCropRect'),
  ocrCropHandle: document.getElementById('ocrCropHandle'),
  ocrPolarityGroup: document.getElementById('ocrPolarityGroup'),
  ocrCropStatus: document.getElementById('ocrCropStatus'),
  runOcrCropBtn: document.getElementById('runOcrCropBtn'),
  toast: document.getElementById('toast')
};

function parseDecimal(val) {
  if (val == null) return NaN;
  const cleaned = String(val).trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return NaN;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function fmtNum(val, decimals = 2) {
  return Number(val).toLocaleString('el-GR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function fmtInt(val) {
  return Math.round(Number(val)).toLocaleString('el-GR');
}

function fmtDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('el-GR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function toLocalDatetimeInputValue(date = new Date()) {
  const d = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return d.toISOString().slice(0, 16);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getActiveVehicle() {
  return (
    state.vehicles.find((v) => v.id === state.settings.activeVehicleId) ||
    state.vehicles[0]
  );
}

function getActiveFillups() {
  const veh = getActiveVehicle();
  return state.fillups.filter((f) => f.vehicleId === veh.id);
}

function getGradeLabels(baseFuel) {
  if (baseFuel === 'Diesel') {
    return { simple: 'Απλό Diesel', super: 'Σούπερ Diesel' };
  }
  if (baseFuel === 'LPG') {
    return { simple: 'Απλό LPG', super: 'Σούπερ LPG' };
  }
  return { simple: 'Απλή (95)', super: 'Σούπερ (100)' };
}

function formatFuelDisplay(baseFuel, grade) {
  const labels = getGradeLabels(baseFuel);
  return grade === 'Σούπερ'
    ? `${baseFuel} • ${labels.super}`
    : `${baseFuel} • ${labels.simple}`;
}

function renderCarMediaHtml(vehicle) {
  const svg = getCarIllustrationSvg(vehicle.bodyType || 'hatchback', vehicle.color || '#10b981');
  if (vehicle.imageUrl) {
    return `<img src="${escapeHtml(vehicle.imageUrl)}" alt="${escapeHtml(vehicle.name)}" onerror="this.parentElement.innerHTML=decodeURIComponent('${encodeURIComponent(svg)}')" />`;
  }
  return svg;
}

function applyTheme(theme) {
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.setAttribute('data-theme', theme);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  els.themeGroup.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
}

function updateOnlineBadge() {
  const online = navigator.onLine;
  els.offlineStatus.textContent = 'Offline';
  els.offlineStatus.classList.toggle('hidden', online);
}

function checkIosBanner() {
  const ua = navigator.userAgent || '';
  const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isStandalone =
    window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches;

  if (isIos && !isStandalone && !state.settings.iosHintDismissed) {
    els.iosInstallBanner.classList.remove('hidden');
  } else {
    els.iosInstallBanner.classList.add('hidden');
  }
}

function navigateTo(viewName) {
  currentView = viewName;
  document.querySelectorAll('.view').forEach((sec) => {
    sec.classList.toggle('active', sec.dataset.view === viewName);
  });
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === viewName);
  });

  if (viewName === 'add' && !els.editingId.value) {
    prepareNewForm();
  }
  if (viewName === 'history' && !els.archiveStatsPane.classList.contains('hidden')) {
    renderStats();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderFillupCard(item, { compact = false } = {}) {
  const tags = [];
  if (item.pricePerLiter > 0) {
    tags.push(`<span class="tag">${fmtNum(item.pricePerLiter, 3)} €/L</span>`);
  }
  if (item.distanceKm != null && item.distanceKm > 0) {
    tags.push(`<span class="tag">+${fmtInt(item.distanceKm)} km</span>`);
  }
  if (item.odometerKm != null) {
    tags.push(`<span class="tag">${fmtInt(item.odometerKm)} km</span>`);
  }
  if (item.litersPer100km != null && item.litersPer100km > 0) {
    tags.push(
      `<span class="tag tag-green">${fmtNum(item.litersPer100km, 1)} L/100km</span>`
    );
  }
  if (!item.fullTank) {
    tags.push(`<span class="tag">Μερικό</span>`);
  }
  tags.push(`<span class="tag">${escapeHtml(item.fuelType)}</span>`);

  const actionsHtml = compact
    ? ''
    : `
      <div class="fillup-actions">
        <button type="button" class="mini-btn" data-edit-id="${escapeHtml(item.id)}">Επεξεργασία</button>
        <button type="button" class="mini-btn danger" data-delete-id="${escapeHtml(item.id)}">Διαγραφή</button>
      </div>
    `;

  return `
    <article class="fillup-row">
      <div class="fillup-top">
        <span class="fillup-station">${escapeHtml(item.station || 'Χωρίς πρατήριο')}</span>
        <span class="fillup-eur">${fmtNum(item.amountEur, 2)} €</span>
      </div>
      <div class="fillup-sub">
        <span>${fmtDate(item.date)}</span>
        <span>${fmtNum(item.liters, 2)} L</span>
      </div>
      <div class="fillup-meta-row">${tags.join('')}</div>
      ${item.notes ? `<div class="fillup-sub" style="margin-top:4px;">${escapeHtml(item.notes)}</div>` : ''}
      ${actionsHtml}
    </article>
  `;
}

function renderActiveVehicleUI() {
  const vehicle = getActiveVehicle();
  els.topbarCarMedia.innerHTML = renderCarMediaHtml(vehicle);

  if (vehicle.isUnconfigured && !vehicle.make) {
    els.activeVehicleName.textContent = 'Επίλεξε Όχημα';
    els.activeVehicleSub.textContent = 'Μάρκα, μοντέλο & κινητήρας';
  } else {
    els.activeVehicleName.textContent = vehicle.name;
    const shortEng = vehicle.engine ? vehicle.engine.split('(')[0].trim() : '';
    const parts = [shortEng, vehicle.baseFuel].filter(Boolean);
    els.activeVehicleSub.textContent = parts.join(' • ') || 'Αλλαγή οχήματος';
  }

  // Lazy-fetch Wikipedia photo if vehicle has make+model but no photo saved yet
  if (vehicle.make && vehicle.model && !vehicle.imageUrl && navigator.onLine) {
    fetchCarPhoto(vehicle.make, vehicle.model).then(async (url) => {
      if (url && !vehicle.imageUrl) {
        vehicle.imageUrl = url;
        state = await saveState(state);
        if (getActiveVehicle().id === vehicle.id) {
          els.topbarCarMedia.innerHTML = renderCarMediaHtml(vehicle);
        }
      }
    });
  }
}

function renderAll() {
  renderActiveVehicleUI();
  applyTheme(state.settings.theme);
  checkIosBanner();

  const enriched = enrichFillups(getActiveFillups());
  const summary = computeSummary(enriched);

  if (summary.avgConsumption != null) {
    els.heroConsumption.innerHTML = `${fmtNum(summary.avgConsumption, 1)} <small>L/100</small>`;
    els.heroCostPer100.textContent =
      summary.avgCostPer100km != null ? `${fmtNum(summary.avgCostPer100km, 2)} €` : '-- €';
  } else {
    els.heroConsumption.innerHTML = `-- <small>L/100</small>`;
    els.heroCostPer100.textContent = '-- €';
  }

  if (summary.count === 0) {
    els.heroMeta.textContent =
      'Καταχώρισε το πρώτο σου γέμισμα για να ξεκινήσουν οι υπολογισμοί.';
  } else if (summary.latestWithConsumption) {
    const l = summary.latestWithConsumption;
    els.heroMeta.textContent = `Τελευταίο φουλ (${l.station}): ${fmtNum(
      l.litersPer100km,
      1
    )} L/100km • ${fmtInt(summary.totalDistanceKm)} km`;
  } else {
    els.heroMeta.textContent = `${summary.count} ${
      summary.count === 1 ? 'καταχώριση' : 'καταχωρίσεις'
    } — βάλε 2 γεμίσματα με χιλιόμετρα για κατανάλωση.`;
  }

  els.kpiMonthEur.textContent = `${fmtNum(summary.monthEur, 2)} €`;
  els.kpiMonthSummary.textContent = `${fmtNum(summary.monthLiters, 1)} L • ${fmtInt(summary.monthKm)} km`;
  els.kpiAvgPrice.textContent =
    summary.avgPricePerLiter != null ? `${fmtNum(summary.avgPricePerLiter, 3)} €/L` : '-- €/L';
  els.kpiLastOdo.textContent =
    summary.latestOdometer != null ? `${fmtInt(summary.latestOdometer)} km` : '-- km';

  const recent = [...enriched].reverse().slice(0, 3);
  if (recent.length === 0) {
    els.recentList.innerHTML = `<div class="empty-state">Δεν υπάρχουν ακόμα καταχωρίσεις.</div>`;
  } else {
    els.recentList.innerHTML = recent
      .map((item) => renderFillupCard(item, { compact: true }))
      .join('');
  }

  renderHistory(enriched);
  renderVehiclesSettings();
  if (currentView === 'history' && !els.archiveStatsPane.classList.contains('hidden')) {
    renderStats(enriched, summary);
  }
}

function renderHistory(preEnriched) {
  const enriched = preEnriched || enrichFillups(getActiveFillups());
  const query = els.historySearch.value.trim().toLocaleLowerCase('el-GR');
  const gradeFilter = els.historyGradeFilter.value;

  const filtered = [...enriched]
    .reverse()
    .filter((f) => {
      if (gradeFilter !== 'all' && f.fuelGrade !== gradeFilter) return false;
      if (!query) return true;
      const hay = `${f.station} ${f.notes} ${f.fuelType}`.toLocaleLowerCase('el-GR');
      return hay.includes(query);
    });

  els.historyCount.textContent = String(filtered.length);
  if (filtered.length === 0) {
    els.historyList.innerHTML = `<div class="empty-state">Δεν βρέθηκαν καταχωρίσεις.</div>`;
    return;
  }

  els.historyList.innerHTML = filtered.map((item) => renderFillupCard(item)).join('');
}

function renderStats(preEnriched, preSummary) {
  const enriched = preEnriched || enrichFillups(getActiveFillups());
  const summary = preSummary || computeSummary(enriched);

  els.statAvgCons.textContent =
    summary.avgConsumption != null ? `Μ.Ο. ${fmtNum(summary.avgConsumption, 1)} L/100km` : '--';
  els.statAvgPrice.textContent =
    summary.avgPricePerLiter != null ? `Μ.Ο. ${fmtNum(summary.avgPricePerLiter, 3)} €/L` : '--';
  els.statYearTotal.textContent = `Φέτος: ${fmtNum(summary.yearEur, 0)} €`;

  const consPoints = enriched
    .filter((f) => f.litersPer100km != null && f.litersPer100km > 0 && f.litersPer100km < 50)
    .slice(-15)
    .map((f) => ({ date: f.date, value: f.litersPer100km }));

  renderLineChart(els.consumptionChart, consPoints, {
    unit: 'L/100',
    decimals: 1,
    strokeColor: '#34C759',
    emptyText: 'Χρειάζονται τουλάχιστον 2 υπολογισμοί κατανάλωσης.'
  });

  const pricePoints = enriched
    .filter((f) => f.pricePerLiter > 0)
    .slice(-15)
    .map((f) => ({ date: f.date, value: f.pricePerLiter }));

  renderLineChart(els.priceChart, pricePoints, {
    unit: '€',
    decimals: 3,
    strokeColor: '#007AFF',
    emptyText: 'Χρειάζονται τουλάχιστον 2 γεμίσματα για γράφημα τιμής.'
  });

  const months = computeMonthlyBreakdown(enriched, 6);
  renderBarChart(els.monthlyChart, months);

  const stations = computeStationStats(enriched);
  if (stations.length === 0) {
    els.stationsList.innerHTML = `<div class="empty-state">Καταχώρισε γεμίσματα με όνομα πρατηρίου για να δεις σύγκριση τιμών.</div>`;
  } else {
    els.stationsList.innerHTML = stations
      .map(
        (s) => `
        <div class="ios-row">
          <div>
            <div class="fillup-station">${escapeHtml(s.name)}</div>
            <div class="brand-tile-meta">${s.visits} ${
          s.visits === 1 ? 'επίσκεψη' : 'επισκέψεις'
        } • ${fmtNum(s.totalEur, 0)} €${
          s.avgConsumption != null ? ` • ${fmtNum(s.avgConsumption, 1)} L/100km` : ''
        }</div>
          </div>
          <div style="text-align:right;">
            <strong>${fmtNum(s.avgPricePerLiter, 3)} €/L</strong>
            <div class="brand-tile-meta">Τελ: ${fmtNum(s.lastPrice, 3)} €</div>
          </div>
        </div>
      `
      )
      .join('');
  }
}

function renderVehiclesSettings() {
  const activeId = getActiveVehicle().id;
  els.vehiclesList.innerHTML = state.vehicles
    .map((v) => {
      const count = state.fillups.filter((f) => f.vehicleId === v.id).length;
      const isActive = v.id === activeId;
      return `
        <div class="ios-row">
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            <div class="model-row-thumb">${renderCarMediaHtml(v)}</div>
            <div style="min-width:0;">
              <strong style="display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(v.name)}</strong>
              <div class="brand-tile-meta">${escapeHtml(v.engine ? `${v.engine} • ${v.baseFuel}` : v.baseFuel)} • ${count} ${count === 1 ? 'γέμισμα' : 'γεμίσματα'}</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
            ${
              isActive
                ? `<span class="tag tag-green">Ενεργό</span>`
                : `<button type="button" class="mini-btn" data-select-vehicle="${escapeHtml(v.id)}">Επιλογή</button>`
            }
            ${
              state.vehicles.length > 1
                ? `<button type="button" class="mini-btn danger" data-delete-vehicle="${escapeHtml(v.id)}">✕</button>`
                : ''
            }
          </div>
        </div>
      `;
    })
    .join('');
}

function renderStationChips() {
  const recent = getRecentStations(state.fillups, 6);
  const combined = [...recent];
  for (const brand of POPULAR_STATIONS) {
    if (
      !combined.some((s) => s.toLocaleLowerCase('el-GR') === brand.toLocaleLowerCase('el-GR'))
    ) {
      combined.push(brand);
    }
    if (combined.length >= 8) break;
  }

  els.stationChips.innerHTML = combined
    .map(
      (name) =>
        `<button type="button" class="chip-btn" data-station-chip="${escapeHtml(name)}">${escapeHtml(name)}</button>`
    )
    .join('');
}

function setKmMode(mode) {
  currentKmMode = mode === 'trip' ? 'trip' : 'odometer';
  document.querySelectorAll('[data-km-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.kmMode === currentKmMode);
  });
  if (currentKmMode === 'odometer') {
    els.kmFieldLabel.textContent = 'Χιλιόμετρα Κοντέρ (km)';
    const summary = computeSummary(enrichFillups(getActiveFillups()));
    els.inputKm.placeholder =
      summary.latestOdometer != null
        ? `Προηγούμενο: ${fmtInt(summary.latestOdometer)}`
        : 'π.χ. 124580';
  } else {
    els.kmFieldLabel.textContent = 'Χιλιόμετρα Διαδρομής (km)';
    els.inputKm.placeholder = 'π.χ. 420';
  }
  updateKmHint();
}

function updateFuelGradeUI(grade) {
  const vehicle = getActiveVehicle();
  const baseFuel = vehicle.baseFuel || 'Βενζίνη';
  const labels = getGradeLabels(baseFuel);

  currentGrade = grade === 'Σούπερ' ? 'Σούπερ' : 'Απλό';
  els.fuelGradeLabel.textContent = `Καύσιμο (${baseFuel})`;
  els.gradeSimpleBtn.textContent = labels.simple;
  els.gradeSuperBtn.textContent = labels.super;

  els.fuelGradeGroup.querySelectorAll('.seg-mini-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.grade === currentGrade);
  });
}

function updateLivePrice(source) {
  const eur = parseDecimal(els.inputAmount.value);
  const liters = parseDecimal(els.inputLiters.value);
  const ppl = parseDecimal(els.inputPricePerLiter.value);

  if (source === 'price') {
    if (ppl > 0 && eur > 0) {
      els.inputLiters.value = (eur / ppl).toFixed(2).replace('.', ',');
    } else if (ppl > 0 && liters > 0) {
      els.inputAmount.value = (liters * ppl).toFixed(2).replace('.', ',');
    }
  }

  const finalEur = parseDecimal(els.inputAmount.value);
  const finalLiters = parseDecimal(els.inputLiters.value);
  if (finalEur > 0 && finalLiters > 0) {
    const calcPpl = finalEur / finalLiters;
    els.livePricePerLiter.textContent = `${fmtNum(calcPpl, 3)} €/L`;
    if (source !== 'price') {
      els.inputPricePerLiter.value = '';
    }
  } else {
    els.livePricePerLiter.textContent = '-- €/L';
  }
}

function updateKmHint() {
  const val = parseDecimal(els.inputKm.value);
  if (currentKmMode === 'trip') {
    els.kmHint.textContent =
      val > 0
        ? `Απόσταση διαδρομής: ${fmtInt(val)} km`
        : 'Πόσα χιλιόμετρα έκανες από το προηγούμενο γέμισμα;';
    return;
  }

  const summary = computeSummary(enrichFillups(getActiveFillups()));
  if (summary.latestOdometer == null) {
    els.kmHint.textContent = 'Βάλε τα συνολικά km του κοντέρ (προαιρετικό).';
    return;
  }

  if (val > 0 && !els.editingId.value) {
    const diff = val - summary.latestOdometer;
    if (diff > 0) {
      els.kmHint.textContent = `+${fmtInt(diff)} km από το προηγούμενο (${fmtInt(
        summary.latestOdometer
      )} km)`;
    } else if (diff < 0) {
      els.kmHint.textContent = `Προσοχή: μικρότερο από το προηγούμενο (${fmtInt(
        summary.latestOdometer
      )} km)`;
    } else {
      els.kmHint.textContent = '';
    }
  } else {
    els.kmHint.textContent = `Τελευταίο οδόμετρο: ${fmtInt(summary.latestOdometer)} km`;
  }
}

function prepareNewForm() {
  const vehicle = getActiveVehicle();
  els.formTitle.textContent = 'Νέο Γέμισμα';
  els.submitFillupBtn.textContent = 'Αποθήκευση';
  els.cancelEditBtn.classList.add('hidden');
  els.editingId.value = '';
  els.fillupForm.reset();
  els.inputFullTank.checked = true;
  els.inputDate.value = toLocalDatetimeInputValue();
  els.livePricePerLiter.textContent = '-- €/L';
  els.formError.classList.add('hidden');
  els.ocrPreviewBox.classList.add('hidden');
  els.ocrCandidateChips.innerHTML = '';
  if (els.moreOptionsDetails) els.moreOptionsDetails.open = false;
  updateFuelGradeUI(vehicle.defaultGrade || 'Απλό');
  setKmMode(vehicle.defaultKmMode || 'odometer');
  renderStationChips();
}

function startEditFillup(id) {
  const item = state.fillups.find((f) => f.id === id);
  if (!item) return;

  navigateTo('add');
  els.formTitle.textContent = 'Επεξεργασία';
  els.submitFillupBtn.textContent = 'Ενημέρωση';
  els.cancelEditBtn.classList.remove('hidden');
  if (els.moreOptionsDetails) els.moreOptionsDetails.open = true;
  els.editingId.value = item.id;
  els.inputAmount.value = item.amountEur.toFixed(2).replace('.', ',');
  els.inputLiters.value = item.liters.toFixed(2).replace('.', ',');
  els.inputPricePerLiter.value = '';
  els.inputStation.value = item.station || '';
  els.inputFullTank.checked = item.fullTank !== false;
  els.inputDate.value = toLocalDatetimeInputValue(new Date(item.date));
  els.inputNotes.value = item.notes || '';
  updateFuelGradeUI(item.fuelGrade || 'Απλό');
  setKmMode(item.kmMode || 'odometer');
  els.inputKm.value =
    item.kmMode === 'trip'
      ? item.tripKm != null
        ? String(item.tripKm)
        : ''
      : item.odometerKm != null
      ? String(item.odometerKm)
      : '';
  updateLivePrice();
  updateKmHint();
  renderStationChips();
}

async function handleFormSubmit(e) {
  e.preventDefault();
  els.formError.classList.add('hidden');

  const amountEur = parseDecimal(els.inputAmount.value);
  const liters = parseDecimal(els.inputLiters.value);
  const station = els.inputStation.value.trim();
  const kmVal = parseDecimal(els.inputKm.value);

  if (!Number.isFinite(amountEur) || amountEur <= 0) {
    showFormError('Βάλε έγκυρο ποσό σε ευρώ (π.χ. 45,00).');
    return;
  }
  if (!Number.isFinite(liters) || liters <= 0) {
    showFormError('Βάλε έγκυρα λίτρα καυσίμου (π.χ. 25,50).');
    return;
  }
  if (!station) {
    showFormError('Γράψε ή επίλεξε από ποιο πρατήριο έβαλες καύσιμο.');
    return;
  }

  const vehicle = getActiveVehicle();
  const dateIso = els.inputDate.value
    ? new Date(els.inputDate.value).toISOString()
    : new Date().toISOString();

  const editingId = els.editingId.value;
  const nowIso = new Date().toISOString();

  const record = {
    id: editingId || generateId('fill'),
    vehicleId: vehicle.id,
    date: dateIso,
    amountEur,
    liters,
    pricePerLiter: amountEur / liters,
    station,
    fuelType: formatFuelDisplay(vehicle.baseFuel || 'Βενζίνη', currentGrade),
    fuelGrade: currentGrade,
    kmMode: currentKmMode,
    odometerKm: currentKmMode === 'odometer' && Number.isFinite(kmVal) && kmVal > 0 ? kmVal : null,
    tripKm: currentKmMode === 'trip' && Number.isFinite(kmVal) && kmVal > 0 ? kmVal : null,
    fullTank: els.inputFullTank.checked,
    notes: els.inputNotes.value.trim(),
    createdAt: nowIso,
    updatedAt: nowIso
  };

  if (editingId) {
    const idx = state.fillups.findIndex((f) => f.id === editingId);
    if (idx !== -1) {
      record.createdAt = state.fillups[idx].createdAt;
      state.fillups[idx] = record;
    }
  } else {
    state.fillups.push(record);
  }

  vehicle.defaultGrade = currentGrade;
  vehicle.defaultKmMode = currentKmMode;

  state = await saveState(state);
  els.editingId.value = '';
  renderAll();
  navigateTo('home');
  showToast(editingId ? 'Το γέμισμα ενημερώθηκε!' : 'Αποθηκεύτηκε στη συσκευή!');
}

function showFormError(msg) {
  els.formError.textContent = msg;
  els.formError.classList.remove('hidden');
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* =========================================================
   REAL VEHICLE GARAGE & CAR CATALOG PICKER MODAL
   ========================================================= */

function openVehicleModal(startStep = null) {
  const active = getActiveVehicle();
  const hasRealCar = state.vehicles.some((v) => !v.isUnconfigured);
  pickerState = {
    step: startStep || (hasRealCar && !active.isUnconfigured ? 'garage' : 'brands'),
    brandSearch: '',
    modelSearch: '',
    selectedBrand: null,
    selectedModel: null,
    selectedEngineIdx: 0,
    customEngineName: '',
    customEngineFuel: 'Βενζίνη',
    selectedColor: '#10b981',
    previewPhotoUrl: '',
    customPhotoDataUrl: ''
  };
  els.vehicleModal.classList.remove('hidden');
  renderVehicleModal();
}

function renderBrandSearchResultsHtml() {
  const { brands: filteredBrands, models: directModelMatches } = searchCarCatalog(
    pickerState.brandSearch
  );
  const hasQuery = pickerState.brandSearch.trim().length > 0;

  return `
    ${
      hasQuery && directModelMatches.length > 0
        ? `
      <div class="field" style="margin-bottom: 12px;">
        <label>Αποτελέσματα μοντέλων (${directModelMatches.length})</label>
        <div class="model-list">
          ${directModelMatches
            .slice(0, 18)
            .map(
              ({ brandObj, modelObj }) => `
            <button type="button" class="model-row" data-direct-brand="${escapeHtml(brandObj.brand)}" data-direct-model="${escapeHtml(modelObj.name)}">
              <div class="model-row-thumb">${getCarIllustrationSvg(modelObj.body, brandObj.accent)}</div>
              <div style="flex:1; min-width:0;">
                <div class="brand-tile-name">${escapeHtml(brandObj.brand)} ${escapeHtml(modelObj.name)}</div>
                <div class="brand-tile-meta">${escapeHtml(BODY_LABELS[modelObj.body] || modelObj.body)} • ${modelObj.engines.length} κινητήρες</div>
              </div>
              <span class="active-car-chevron">›</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `
        : ''
    }
    ${
      filteredBrands.length > 0
        ? `
      <div class="brand-grid">
        ${filteredBrands
          .map((b) => {
            const initials = b.brand.slice(0, 2).toUpperCase();
            const logoUrl = getBrandLogoUrl(b.brand);
            const badgeInner = logoUrl
              ? `<img src="${escapeHtml(logoUrl)}" alt="" class="brand-logo-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'" /><span style="display:none;">${escapeHtml(initials)}</span>`
              : `<span>${escapeHtml(initials)}</span>`;
            return `
              <button type="button" class="brand-tile" data-pick-brand="${escapeHtml(b.brand)}">
                <span class="brand-monogram" style="background:${b.accent};">${badgeInner}</span>
                <div style="min-width:0;">
                  <div class="brand-tile-name">${escapeHtml(b.brand)}</div>
                  <div class="brand-tile-meta">${b.models.length} μοντέλα</div>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
    `
        : directModelMatches.length === 0
        ? `<div class="empty-state">Δεν βρέθηκε μάρκα ή μοντέλο για «${escapeHtml(pickerState.brandSearch)}».</div>`
        : ''
    }
  `;
}

function renderModelSearchResultsHtml(brandObj) {
  const models = searchBrandModels(brandObj, pickerState.modelSearch);
  if (models.length === 0) {
    return `<div class="empty-state">Δεν βρέθηκαν μοντέλα για «${escapeHtml(pickerState.modelSearch)}».</div>`;
  }
  return models
    .map(
      (m) => `
    <button type="button" class="model-row" data-pick-model="${escapeHtml(m.name)}">
      <div class="model-row-thumb">
        ${getCarIllustrationSvg(m.body, brandObj.accent)}
      </div>
      <div style="flex:1; min-width:0;">
        <div class="brand-tile-name">${escapeHtml(m.name)}</div>
        <div class="brand-tile-meta">${escapeHtml(BODY_LABELS[m.body] || m.body)} • ${m.engines.length} κινητήρες</div>
      </div>
      <span class="active-car-chevron">›</span>
    </button>
  `
    )
    .join('');
}

function renderVehicleModal() {
  const step = pickerState.step;

  if (step === 'garage') {
    els.vehicleModalTitle.textContent = 'Το Γκαράζ μου';
    els.pickerBackBtn.classList.add('hidden');
    const activeId = getActiveVehicle().id;

    els.vehicleModalBody.innerHTML = `
      <div class="garage-list">
        ${state.vehicles
          .map((v) => {
            const isActive = v.id === activeId;
            return `
              <div class="garage-card ${isActive ? 'is-active' : ''}">
                <button type="button" class="garage-card-main" data-pick-vehicle="${escapeHtml(v.id)}">
                  <div class="model-row-thumb">${renderCarMediaHtml(v)}</div>
                  <div style="min-width:0; flex:1;">
                    <div class="brand-tile-name">${escapeHtml(v.name)}</div>
                    <div class="brand-tile-meta">${escapeHtml(v.engine ? `${v.engine} • ${v.baseFuel}` : v.baseFuel)}</div>
                  </div>
                  <span>${isActive ? '✓' : ''}</span>
                </button>
                <label class="mini-btn" title="Δική σου φωτογραφία" style="cursor:pointer;">
                  📷
                  <input type="file" accept="image/*" class="sr-only" data-garage-photo-id="${escapeHtml(v.id)}" />
                </label>
                ${
                  state.vehicles.length > 1
                    ? `<button type="button" class="mini-btn danger" data-delete-vehicle="${escapeHtml(v.id)}">✕</button>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
      <button type="button" class="ios-btn-primary" id="startAddCarBtn" style="margin-top: 12px;">
        + Επιλογή Πραγματικού Αυτοκινήτου
      </button>
    `;
    return;
  }

  if (step === 'brands') {
    els.vehicleModalTitle.textContent = 'Επίλεξε Όχημα';
    const hasRealCar = state.vehicles.some((v) => !v.isUnconfigured);
    els.pickerBackBtn.classList.toggle('hidden', !hasRealCar);

    els.vehicleModalBody.innerHTML = `
      <input type="search" class="picker-search" id="brandSearchInput" placeholder="Ψάξε μάρκα, μοντέλο ή κινητήρα (π.χ. fiat punto 1.3)..." value="${escapeHtml(pickerState.brandSearch)}" />
      <div id="brandSearchResults">${renderBrandSearchResultsHtml()}</div>
      <button type="button" class="secondary-btn" id="openCustomCarBtn" style="width:100%; margin-top:12px;">
        Δεν βρίσκεις το μοντέλο; Χειροκίνητη εισαγωγή
      </button>
    `;
    return;
  }

  if (step === 'models') {
    const brandObj = pickerState.selectedBrand;
    els.vehicleModalTitle.textContent = `${brandObj.brand} — Μοντέλο`;
    els.pickerBackBtn.classList.remove('hidden');

    els.vehicleModalBody.innerHTML = `
      <input type="search" class="picker-search" id="modelSearchInput" placeholder="Αναζήτηση μοντέλου ή κινητήρα ${escapeHtml(brandObj.brand)}..." value="${escapeHtml(pickerState.modelSearch)}" />
      <div class="model-list" id="modelSearchResults">
        ${renderModelSearchResultsHtml(brandObj)}
      </div>
      <button type="button" class="secondary-btn" id="openCustomCarBtn" style="width:100%; margin-top:12px;">
        Άλλο μοντέλο ${escapeHtml(brandObj.brand)} (Χειροκίνητα)
      </button>
    `;
    return;
  }

  if (step === 'engine') {
    const brandObj = pickerState.selectedBrand;
    const modelObj = pickerState.selectedModel;
    els.vehicleModalTitle.textContent = `${brandObj.brand} ${modelObj.name}`;
    els.pickerBackBtn.classList.remove('hidden');

    const selectedEngine =
      pickerState.selectedEngineIdx === -1
        ? {
            name: pickerState.customEngineName || 'Άλλος κινητήρας',
            fuel: pickerState.customEngineFuel
          }
        : modelObj.engines[pickerState.selectedEngineIdx] || modelObj.engines[0];

    const previewSvg = getCarIllustrationSvg(modelObj.body, pickerState.selectedColor);
    const activePreviewImg = pickerState.customPhotoDataUrl || pickerState.previewPhotoUrl;
    const previewMedia = activePreviewImg
      ? `<img src="${escapeHtml(activePreviewImg)}" alt="${escapeHtml(modelObj.name)}" onerror="this.parentElement.innerHTML=decodeURIComponent('${encodeURIComponent(previewSvg)}')" />`
      : previewSvg;

    els.vehicleModalBody.innerHTML = `
      <div class="car-preview-hero">
        <div class="car-preview-photo" id="modalCarPreviewPhoto">${previewMedia}</div>
        <div style="min-width:0;">
          <div class="brand-tile-name">${escapeHtml(brandObj.brand)} ${escapeHtml(modelObj.name)}</div>
          <div class="brand-tile-meta">${escapeHtml(BODY_LABELS[modelObj.body] || '')}</div>
          <div class="tag tag-green" style="display:inline-block; margin-top:6px;">
            ${escapeHtml(selectedEngine.fuel)}
          </div>
        </div>
      </div>

      <div class="photo-upload-row">
        <label class="secondary-btn file-btn">
          📷 Δική μου φωτογραφία
          <input type="file" id="customCarPhotoInput" accept="image/*" class="sr-only" />
        </label>
        ${
          pickerState.customPhotoDataUrl
            ? `<button type="button" class="secondary-btn" id="resetCarPhotoBtn" style="flex:0 0 auto;">Επαναφορά</button>`
            : ''
        }
      </div>

      <div style="margin-bottom:10px;">
        <div class="muted-label">Χρώμα</div>
        <div class="color-swatches">
          ${CAR_COLORS.map(
            (c) =>
              `<button type="button" class="color-swatch ${
                c.hex === pickerState.selectedColor ? 'active' : ''
              }" style="background:${c.hex};" title="${escapeHtml(c.name)}" data-pick-color="${c.hex}"></button>`
          ).join('')}
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <div class="muted-label" style="margin-bottom:6px;">Επίλεξε Κινητήρα</div>
        <div class="engine-list">
          ${modelObj.engines
            .map(
              (eng, idx) => `
            <button type="button" class="engine-row ${
              pickerState.selectedEngineIdx === idx ? 'selected' : ''
            }" data-pick-engine="${idx}">
              <span><strong>${escapeHtml(eng.name)}</strong></span>
              <span class="tag">${escapeHtml(eng.fuel)}</span>
            </button>
          `
            )
            .join('')}
          <button type="button" class="engine-row ${
            pickerState.selectedEngineIdx === -1 ? 'selected' : ''
          }" data-pick-engine="-1">
            <span><strong>Άλλος κινητήρας</strong></span>
            <span class="tag">Custom</span>
          </button>
        </div>
      </div>

      ${
        pickerState.selectedEngineIdx === -1
          ? `
        <div class="ios-group" style="margin-bottom:12px;">
          <div class="ios-field-row">
            <label for="customEngName">Κινητήρας</label>
            <input type="text" id="customEngName" placeholder="π.χ. 1.6 Turbo" value="${escapeHtml(pickerState.customEngineName)}" />
          </div>
          <div class="ios-row">
            <label class="ios-row-label" for="customEngFuel">Καύσιμο</label>
            <select id="customEngFuel" class="ios-select">
              <option value="Βενζίνη" ${pickerState.customEngineFuel === 'Βενζίνη' ? 'selected' : ''}>Βενζίνη</option>
              <option value="Diesel" ${pickerState.customEngineFuel === 'Diesel' ? 'selected' : ''}>Diesel</option>
              <option value="LPG" ${pickerState.customEngineFuel === 'LPG' ? 'selected' : ''}>LPG</option>
            </select>
          </div>
        </div>
      `
          : ''
      }

      <button type="button" class="ios-btn-primary" id="confirmSaveCarBtn">
        Αποθήκευση Οχήματος
      </button>
    `;
    return;
  }

  if (step === 'custom') {
    els.vehicleModalTitle.textContent = 'Προσθήκη Άλλου Οχήματος';
    els.pickerBackBtn.classList.remove('hidden');
    const prefillBrand = pickerState.selectedBrand ? pickerState.selectedBrand.brand : '';
    const customSvg = getCarIllustrationSvg('hatchback', '#007AFF');
    const customPreview = pickerState.customPhotoDataUrl
      ? `<img src="${escapeHtml(pickerState.customPhotoDataUrl)}" alt="Προεπισκόπηση" />`
      : customSvg;

    els.vehicleModalBody.innerHTML = `
      <form id="customCarForm">
        <div class="car-preview-hero">
          <div class="car-preview-photo">${customPreview}</div>
          <div class="photo-upload-row" style="margin:0; flex:1;">
            <label class="secondary-btn file-btn">
              📷 Δική μου φωτογραφία
              <input type="file" id="customCarPhotoInput" accept="image/*" class="sr-only" />
            </label>
          </div>
        </div>
        <div class="ios-group">
          <div class="ios-field-row">
            <label for="customMakeInput">Μάρκα *</label>
            <input type="text" id="customMakeInput" placeholder="π.χ. Alfa Romeo" value="${escapeHtml(prefillBrand)}" required />
          </div>
          <div class="ios-field-row">
            <label for="customModelInput">Μοντέλο *</label>
            <input type="text" id="customModelInput" placeholder="π.χ. 147" required />
          </div>
          <div class="ios-field-row">
            <label for="customEngineInput">Κινητήρας *</label>
            <input type="text" id="customEngineInput" placeholder="π.χ. 1.6 Twin Spark" required />
          </div>
        </div>
        <div style="margin-bottom:14px;">
          <div class="muted-label" style="margin-bottom:6px;">Καύσιμο Οχήματος</div>
          <div class="pill-group" style="grid-template-columns: repeat(3, 1fr);">
            <button type="button" class="pill-btn ${pickerState.customEngineFuel === 'Βενζίνη' ? 'active' : ''}" data-custom-fuel="Βενζίνη">Βενζίνη</button>
            <button type="button" class="pill-btn ${pickerState.customEngineFuel === 'Diesel' ? 'active' : ''}" data-custom-fuel="Diesel">Diesel</button>
            <button type="button" class="pill-btn ${pickerState.customEngineFuel === 'LPG' ? 'active' : ''}" data-custom-fuel="LPG">LPG</button>
          </div>
        </div>
        <button type="submit" class="ios-btn-primary">Αποθήκευση Οχήματος</button>
      </form>
    `;
  }
}

async function saveChosenVehicle({
  make,
  model,
  engine,
  baseFuel,
  bodyType,
  color,
  imageUrl
}) {
  const fullName = `${make} ${model}`.trim();
  const active = getActiveVehicle();

  // If the only existing vehicle is the blank placeholder, replace it cleanly
  if (state.vehicles.length === 1 && active.isUnconfigured) {
    Object.assign(active, {
      name: fullName,
      make,
      model,
      engine,
      baseFuel,
      bodyType,
      color,
      imageUrl: imageUrl || '',
      isUnconfigured: false
    });
  } else {
    const veh = {
      id: generateId('veh'),
      name: fullName,
      make,
      model,
      engine,
      baseFuel,
      bodyType,
      color,
      imageUrl: imageUrl || '',
      defaultGrade: 'Απλό',
      defaultKmMode: 'odometer',
      isUnconfigured: false,
      createdAt: new Date().toISOString()
    };
    state.vehicles.push(veh);
    state.settings.activeVehicleId = veh.id;
  }

  state = await saveState(state);
  els.vehicleModal.classList.add('hidden');
  renderAll();
  if (currentView === 'add') {
    updateFuelGradeUI(getActiveVehicle().defaultGrade || 'Απλό');
  }
  showToast(`Ενεργό όχημα: ${fullName}`);
}

function createDemoFillups(vehicle) {
  const now = new Date();
  const daysAgo = (d) => new Date(now.getTime() - d * 86400000).toISOString();
  const baseFuel = vehicle.baseFuel || 'Βενζίνη';
  return [
    {
      id: generateId('fill'),
      vehicleId: vehicle.id,
      date: daysAgo(45),
      amountEur: 55.2,
      liters: 30.0,
      pricePerLiter: 1.84,
      station: 'Shell Κηφισίας',
      fuelType: formatFuelDisplay(baseFuel, 'Απλό'),
      fuelGrade: 'Απλό',
      kmMode: 'odometer',
      odometerKm: 123500,
      tripKm: null,
      fullTank: true,
      notes: 'Πρώτο φουλ'
    },
    {
      id: generateId('fill'),
      vehicleId: vehicle.id,
      date: daysAgo(31),
      amountEur: 52.78,
      liters: 29.0,
      pricePerLiter: 1.82,
      station: 'EKO Λ. Βουλιαγμένης',
      fuelType: formatFuelDisplay(baseFuel, 'Απλό'),
      fuelGrade: 'Απλό',
      kmMode: 'odometer',
      odometerKm: 123920,
      tripKm: null,
      fullTank: true,
      notes: ''
    },
    {
      id: generateId('fill'),
      vehicleId: vehicle.id,
      date: daysAgo(18),
      amountEur: 49.56,
      liters: 28.0,
      pricePerLiter: 1.77,
      station: 'Aegean Μεσογείων',
      fuelType: formatFuelDisplay(baseFuel, 'Σούπερ'),
      fuelGrade: 'Σούπερ',
      kmMode: 'odometer',
      odometerKm: 124345,
      tripKm: null,
      fullTank: true,
      notes: 'Καλύτερη τιμή'
    },
    {
      id: generateId('fill'),
      vehicleId: vehicle.id,
      date: daysAgo(5),
      amountEur: 54.6,
      liters: 30.0,
      pricePerLiter: 1.82,
      station: 'Shell Κηφισίας',
      fuelType: formatFuelDisplay(baseFuel, 'Απλό'),
      fuelGrade: 'Απλό',
      kmMode: 'odometer',
      odometerKm: 124790,
      tripKm: null,
      fullTank: true,
      notes: 'Εθνική οδός'
    }
  ];
}

function bindEvents() {
  document.addEventListener('click', async (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      navigateTo(navBtn.dataset.nav);
      return;
    }

    const chip = e.target.closest('[data-station-chip]');
    if (chip) {
      els.inputStation.value = chip.dataset.stationChip;
      return;
    }

    const kmBtn = e.target.closest('[data-km-mode]');
    if (kmBtn) {
      setKmMode(kmBtn.dataset.kmMode);
      return;
    }

    const gradeBtn = e.target.closest('[data-grade]');
    if (gradeBtn) {
      updateFuelGradeUI(gradeBtn.dataset.grade);
      return;
    }

    const themeBtn = e.target.closest('[data-theme]');
    if (themeBtn) {
      state.settings.theme = themeBtn.dataset.theme;
      state = await saveState(state);
      applyTheme(state.settings.theme);
      return;
    }

    const editBtn = e.target.closest('[data-edit-id]');
    if (editBtn) {
      startEditFillup(editBtn.dataset.editId);
      return;
    }

    const delBtn = e.target.closest('[data-delete-id]');
    if (delBtn) {
      if (confirm('Να διαγραφεί αυτή η καταχώριση;')) {
        state.fillups = state.fillups.filter((f) => f.id !== delBtn.dataset.deleteId);
        state = await saveState(state);
        renderAll();
        showToast('Η καταχώριση διαγράφηκε.');
      }
      return;
    }

    const pickVeh = e.target.closest('[data-pick-vehicle], [data-select-vehicle]');
    if (pickVeh) {
      const id = pickVeh.dataset.pickVehicle || pickVeh.dataset.selectVehicle;
      state.settings.activeVehicleId = id;
      state = await saveState(state);
      els.vehicleModal.classList.add('hidden');
      renderAll();
      if (currentView === 'add') {
        updateFuelGradeUI(getActiveVehicle().defaultGrade || 'Απλό');
      }
      showToast(`Όχημα: ${getActiveVehicle().name}`);
      return;
    }

    const delVeh = e.target.closest('[data-delete-vehicle]');
    if (delVeh) {
      const id = delVeh.dataset.deleteVehicle;
      if (state.vehicles.length <= 1) return;
      if (confirm('Να διαγραφεί το όχημα και όλα τα γεμίσματά του;')) {
        state.vehicles = state.vehicles.filter((v) => v.id !== id);
        state.fillups = state.fillups.filter((f) => f.vehicleId !== id);
        if (state.settings.activeVehicleId === id) {
          state.settings.activeVehicleId = state.vehicles[0].id;
        }
        state = await saveState(state);
        renderAll();
        if (!els.vehicleModal.classList.contains('hidden')) {
          renderVehicleModal();
        }
        showToast('Το όχημα διαγράφηκε.');
      }
      return;
    }

    // Modal Picker Clicks
    if (e.target.id === 'startAddCarBtn') {
      pickerState.step = 'brands';
      renderVehicleModal();
      return;
    }

    if (e.target.id === 'openCustomCarBtn') {
      pickerState.step = 'custom';
      renderVehicleModal();
      return;
    }

    const directRow = e.target.closest('[data-direct-brand]');
    if (directRow) {
      const brandName = directRow.dataset.directBrand;
      const modelName = directRow.dataset.directModel;
      const brandObj = CAR_CATALOG.find((b) => b.brand === brandName) || null;
      const modelObj = brandObj?.models.find((m) => m.name === modelName) || null;
      if (brandObj && modelObj) {
        pickerState.selectedBrand = brandObj;
        pickerState.selectedModel = modelObj;
        pickerState.selectedEngineIdx = findBestEngineIndex(
          modelObj.engines,
          pickerState.brandSearch
        );
        pickerState.selectedColor = brandObj.accent || '#10b981';
        pickerState.previewPhotoUrl = '';
        pickerState.customPhotoDataUrl = '';
        pickerState.step = 'engine';
        renderVehicleModal();

        fetchCarPhoto(brandObj.brand, modelName).then((url) => {
          if (
            url &&
            pickerState.step === 'engine' &&
            pickerState.selectedModel?.name === modelName
          ) {
            pickerState.previewPhotoUrl = url;
            const previewBox = document.getElementById('modalCarPreviewPhoto');
            if (previewBox && !pickerState.customPhotoDataUrl) {
              const svg = getCarIllustrationSvg(
                pickerState.selectedModel.body,
                pickerState.selectedColor
              );
              previewBox.innerHTML = `<img src="${escapeHtml(url)}" alt="${escapeHtml(modelName)}" onerror="this.parentElement.innerHTML=decodeURIComponent('${encodeURIComponent(svg)}')" />`;
            }
          }
        });
      }
      return;
    }

    const brandTile = e.target.closest('[data-pick-brand]');
    if (brandTile) {
      const brandName = brandTile.dataset.pickBrand;
      pickerState.selectedBrand = CAR_CATALOG.find((b) => b.brand === brandName) || null;
      pickerState.modelSearch = '';
      pickerState.step = 'models';
      renderVehicleModal();
      return;
    }

    const modelRow = e.target.closest('[data-pick-model]');
    if (modelRow) {
      const modelName = modelRow.dataset.pickModel;
      const brandObj = pickerState.selectedBrand;
      pickerState.selectedModel = brandObj.models.find((m) => m.name === modelName) || null;
      pickerState.selectedEngineIdx = findBestEngineIndex(
        pickerState.selectedModel?.engines,
        pickerState.modelSearch || pickerState.brandSearch
      );
      pickerState.selectedColor = brandObj.accent || '#10b981';
      pickerState.previewPhotoUrl = '';
      pickerState.step = 'engine';
      renderVehicleModal();

      // Fetch real Wikipedia car photo asynchronously when online
      fetchCarPhoto(brandObj.brand, modelName).then((url) => {
        if (
          url &&
          pickerState.step === 'engine' &&
          pickerState.selectedModel?.name === modelName
        ) {
          pickerState.previewPhotoUrl = url;
          const previewBox = document.getElementById('modalCarPreviewPhoto');
          if (previewBox && !pickerState.customPhotoDataUrl) {
            const svg = getCarIllustrationSvg(
              pickerState.selectedModel.body,
              pickerState.selectedColor
            );
            previewBox.innerHTML = `<img src="${escapeHtml(url)}" alt="${escapeHtml(modelName)}" onerror="this.parentElement.innerHTML=decodeURIComponent('${encodeURIComponent(svg)}')" />`;
          }
        }
      });
      return;
    }

    const colorBtn = e.target.closest('[data-pick-color]');
    if (colorBtn) {
      pickerState.selectedColor = colorBtn.dataset.pickColor;
      renderVehicleModal();
      return;
    }

    const engBtn = e.target.closest('[data-pick-engine]');
    if (engBtn) {
      pickerState.selectedEngineIdx = Number(engBtn.dataset.pickEngine);
      renderVehicleModal();
      return;
    }

    const customFuelBtn = e.target.closest('[data-custom-fuel]');
    if (customFuelBtn) {
      pickerState.customEngineFuel = customFuelBtn.dataset.customFuel;
      renderVehicleModal();
      return;
    }

    if (e.target.id === 'resetCarPhotoBtn') {
      pickerState.customPhotoDataUrl = '';
      renderVehicleModal();
      return;
    }

    const ocrChip = e.target.closest('[data-ocr-pick]');
    if (ocrChip) {
      els.inputKm.value = ocrChip.dataset.ocrPick;
      updateKmHint();
      return;
    }

    if (e.target.id === 'confirmSaveCarBtn') {
      const brandObj = pickerState.selectedBrand;
      const modelObj = pickerState.selectedModel;
      let engineName = '';
      let baseFuel = 'Βενζίνη';

      if (pickerState.selectedEngineIdx === -1) {
        const inputName = document.getElementById('customEngName')?.value.trim();
        const selFuel = document.getElementById('customEngFuel')?.value;
        engineName = inputName || 'Άλλος κινητήρας';
        baseFuel = selFuel || 'Βενζίνη';
      } else {
        const eng = modelObj.engines[pickerState.selectedEngineIdx] || modelObj.engines[0];
        engineName = eng.name;
        baseFuel = eng.fuel;
      }

      await saveChosenVehicle({
        make: brandObj.brand,
        model: modelObj.name,
        engine: engineName,
        baseFuel,
        bodyType: modelObj.body,
        color: pickerState.selectedColor,
        imageUrl: pickerState.customPhotoDataUrl || pickerState.previewPhotoUrl
      });
    }
  });

  // Modal delegated inputs & forms
  els.vehicleModalBody.addEventListener('input', (e) => {
    if (e.target.id === 'brandSearchInput') {
      pickerState.brandSearch = e.target.value;
      const box = document.getElementById('brandSearchResults');
      if (box) box.innerHTML = renderBrandSearchResultsHtml();
    } else if (e.target.id === 'modelSearchInput') {
      pickerState.modelSearch = e.target.value;
      const box = document.getElementById('modelSearchResults');
      if (box && pickerState.selectedBrand) {
        box.innerHTML = renderModelSearchResultsHtml(pickerState.selectedBrand);
      }
    } else if (e.target.id === 'customEngName') {
      pickerState.customEngineName = e.target.value;
    }
  });

  els.vehicleModalBody.addEventListener('change', async (e) => {
    if (e.target.id === 'customEngFuel') {
      pickerState.customEngineFuel = e.target.value;
      renderVehicleModal();
    } else if (e.target.id === 'customCarPhotoInput') {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        pickerState.customPhotoDataUrl = await compressImageToDataUrl(file);
        renderVehicleModal();
        showToast('Η φωτογραφία προστέθηκε!');
      } catch (err) {
        showToast(err.message || 'Αποτυχία φόρτωσης φωτογραφίας.');
      }
    } else if (e.target.dataset.garagePhotoId) {
      const vehId = e.target.dataset.garagePhotoId;
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageToDataUrl(file);
        const veh = state.vehicles.find((v) => v.id === vehId);
        if (veh) {
          veh.imageUrl = dataUrl;
          state = await saveState(state);
          renderAll();
          renderVehicleModal();
          showToast('Η φωτογραφία του οχήματος ενημερώθηκε!');
        }
      } catch (err) {
        showToast(err.message || 'Αποτυχία φόρτωσης φωτογραφίας.');
      }
    }
  });

  els.vehicleModalBody.addEventListener('submit', async (e) => {
    if (e.target.id === 'customCarForm') {
      e.preventDefault();
      const make = document.getElementById('customMakeInput').value.trim();
      const model = document.getElementById('customModelInput').value.trim();
      const engine = document.getElementById('customEngineInput').value.trim();
      if (!make || !model || !engine) return;

      const photo = pickerState.customPhotoDataUrl || (await fetchCarPhoto(make, model));
      await saveChosenVehicle({
        make,
        model,
        engine,
        baseFuel: pickerState.customEngineFuel,
        bodyType: 'hatchback',
        color: '#10b981',
        imageUrl: photo
      });
    }
  });

  els.pickerBackBtn.addEventListener('click', () => {
    if (pickerState.step === 'engine') pickerState.step = 'models';
    else if (pickerState.step === 'models') pickerState.step = 'brands';
    else if (pickerState.step === 'custom') {
      pickerState.step = pickerState.selectedBrand ? 'models' : 'brands';
    } else if (pickerState.step === 'brands') pickerState.step = 'garage';
    renderVehicleModal();
  });

  els.quickAddBtn.addEventListener('click', () => navigateTo('add'));
  els.cancelEditBtn.addEventListener('click', () => {
    els.editingId.value = '';
    prepareNewForm();
    navigateTo('history');
  });

  els.fillupForm.addEventListener('submit', handleFormSubmit);
  els.inputAmount.addEventListener('input', () => updateLivePrice('amount'));
  els.inputLiters.addEventListener('input', () => updateLivePrice('liters'));
  els.inputPricePerLiter.addEventListener('input', () => updateLivePrice('price'));
  els.inputKm.addEventListener('input', updateKmHint);

  els.historySearch.addEventListener('input', () => renderHistory());
  els.historyGradeFilter.addEventListener('change', () => renderHistory());

let ocrCropState = {
  img: null,
  objUrl: '',
  polarity: 'auto',
  rect: { x: 0.15, y: 0.35, w: 0.7, h: 0.28 }
};

function applyCropRectStyles() {
  const r = ocrCropState.rect;
  els.ocrCropRect.style.left = `${(r.x * 100).toFixed(2)}%`;
  els.ocrCropRect.style.top = `${(r.y * 100).toFixed(2)}%`;
  els.ocrCropRect.style.width = `${(r.w * 100).toFixed(2)}%`;
  els.ocrCropRect.style.height = `${(r.h * 100).toFixed(2)}%`;
}

function openOcrCropModalWithImage(img, srcUrl) {
  ocrCropState.img = img;
  ocrCropState.objUrl = srcUrl;
  // Default box centered nicely; if image is very wide/short (already cropped), cover most of it
  const isWideStrip = img.width / img.height > 2.1;
  ocrCropState.rect = isWideStrip
    ? { x: 0.06, y: 0.1, w: 0.88, h: 0.8 }
    : { x: 0.16, y: 0.36, w: 0.68, h: 0.28 };
  els.ocrCropImg.src = srcUrl;
  els.ocrCropStatus.textContent = '';
  els.runOcrCropBtn.disabled = false;
  els.runOcrCropBtn.textContent = 'Ανάγνωση Χιλιομέτρων';
  applyCropRectStyles();
  els.ocrCropModal.classList.remove('hidden');
}

async function runOcrOnCurrentCrop() {
  if (!ocrCropState.img) return;
  els.runOcrCropBtn.disabled = true;
  els.ocrCropStatus.textContent = 'Ανάγνωση...';

  const summary = computeSummary(enrichFillups(getActiveFillups()));
  try {
    const res = await recognizeOdometerFromRegion(
      ocrCropState.img,
      ocrCropState.rect,
      {
        lastOdometer: summary.latestOdometer,
        mode: currentKmMode,
        polarity: ocrCropState.polarity,
        onProgress: (msg) => {
          els.ocrCropStatus.textContent = msg;
        }
      }
    );

    els.ocrPreviewBox.classList.remove('hidden');
    if (res.previewDataUrl) {
      els.ocrPreviewImg.src = res.previewDataUrl;
    }

    if (res.bestValue != null) {
      els.inputKm.value = String(res.bestValue);
      updateKmHint();
      els.ocrStatusText.textContent = `Εντοπίστηκαν: ${fmtInt(res.bestValue)} km`;
      els.ocrCandidateChips.innerHTML = res.candidates
        .map(
          (n) =>
            `<button type="button" class="chip-btn" data-ocr-pick="${n}">${fmtNum(
              n,
              Number.isInteger(n) ? 0 : 1
            )} km</button>`
        )
        .join('');
      els.ocrCropModal.classList.add('hidden');
      showToast(`Οδόμετρο: ${fmtInt(res.bestValue)} km`);
    } else {
      els.ocrCropStatus.textContent =
        'Δεν διαβάστηκε καθαρά αριθμός. Κάνε πιο σφιχτή περικοπή γύρω από τα ψηφία ή άλλαξε τύπο οθόνης.';
    }
  } catch (err) {
    els.ocrCropStatus.textContent =
      err.message || 'Αδυναμία ανάγνωσης. Γράψε τα χλμ χειροκίνητα.';
  } finally {
    els.runOcrCropBtn.disabled = false;
    els.runOcrCropBtn.textContent = 'Ανάγνωση Χιλιομέτρων';
  }
}

function bindCropInteractions() {
  let dragMode = null; // 'move' | 'resize'
  let startX = 0;
  let startY = 0;
  let startRect = null;

  const beginDrag = (mode, e) => {
    e.preventDefault();
    e.stopPropagation();
    dragMode = mode;
    startX = e.clientX;
    startY = e.clientY;
    startRect = { ...ocrCropState.rect };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  els.ocrCropRect.addEventListener('pointerdown', (e) => {
    if (e.target === els.ocrCropHandle) return;
    beginDrag('move', e);
  });

  els.ocrCropHandle.addEventListener('pointerdown', (e) => {
    beginDrag('resize', e);
  });

  const onMove = (e) => {
    if (!dragMode || !startRect) return;
    const stageRect = els.ocrCropStage.getBoundingClientRect();
    if (stageRect.width <= 0 || stageRect.height <= 0) return;

    const dx = (e.clientX - startX) / stageRect.width;
    const dy = (e.clientY - startY) / stageRect.height;

    if (dragMode === 'move') {
      const nx = Math.min(1 - startRect.w, Math.max(0, startRect.x + dx));
      const ny = Math.min(1 - startRect.h, Math.max(0, startRect.y + dy));
      ocrCropState.rect.x = nx;
      ocrCropState.rect.y = ny;
    } else if (dragMode === 'resize') {
      const nw = Math.min(1 - startRect.x, Math.max(0.14, startRect.w + dx));
      const nh = Math.min(1 - startRect.y, Math.max(0.08, startRect.h + dy));
      ocrCropState.rect.w = nw;
      ocrCropState.rect.h = nh;
    }
    applyCropRectStyles();
  };

  const endDrag = () => {
    dragMode = null;
    startRect = null;
  };

  els.ocrCropRect.addEventListener('pointermove', onMove);
  els.ocrCropHandle.addEventListener('pointermove', onMove);
  els.ocrCropRect.addEventListener('pointerup', endDrag);
  els.ocrCropRect.addEventListener('pointercancel', endDrag);
  els.ocrCropHandle.addEventListener('pointerup', endDrag);
  els.ocrCropHandle.addEventListener('pointercancel', endDrag);
}

bindCropInteractions();

  els.odometerCameraInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, {
        maxWidth: 1400,
        maxHeight: 1400,
        quality: 0.92
      });
      const img = await readFileAsImage(file);
      openOcrCropModalWithImage(img, dataUrl);
    } catch (err) {
      showToast(err.message || 'Αποτυχία φόρτωσης φωτογραφίας.');
    } finally {
      e.target.value = '';
    }
  });

  els.ocrPolarityGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ocr-polarity]');
    if (!btn) return;
    ocrCropState.polarity = btn.dataset.ocrPolarity;
    els.ocrPolarityGroup.querySelectorAll('.seg-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
  });

  els.runOcrCropBtn.addEventListener('click', runOcrOnCurrentCrop);
  els.reopenCropBtn.addEventListener('click', () => {
    if (ocrCropState.img && ocrCropState.objUrl) {
      els.ocrCropModal.classList.remove('hidden');
      applyCropRectStyles();
    }
  });
  els.closeOcrCropModal.addEventListener('click', () => {
    els.ocrCropModal.classList.add('hidden');
  });

  els.closeOcrBox.addEventListener('click', () => {
    els.ocrPreviewBox.classList.add('hidden');
  });

  els.archiveSegment.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-archive-tab]');
    if (!btn) return;
    const tab = btn.dataset.archiveTab;
    els.archiveSegment.querySelectorAll('.seg-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    const isStats = tab === 'stats';
    els.archiveListPane.classList.toggle('hidden', isStats);
    els.archiveStatsPane.classList.toggle('hidden', !isStats);
    if (isStats) renderStats();
  });

  els.vehicleSwitchBtn.addEventListener('click', () => openVehicleModal());
  els.settingsAddCarBtn.addEventListener('click', () => openVehicleModal('brands'));
  els.closeVehicleModal.addEventListener('click', () =>
    els.vehicleModal.classList.add('hidden')
  );
  els.vehicleModal.addEventListener('click', (e) => {
    if (e.target === els.vehicleModal) els.vehicleModal.classList.add('hidden');
  });

  els.dismissIosBanner.addEventListener('click', async () => {
    state.settings.iosHintDismissed = true;
    state = await saveState(state);
    els.iosInstallBanner.classList.add('hidden');
  });

  els.exportJsonBtn.addEventListener('click', () => {
    const json = buildExportJSON(state);
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadFile(json, `kausima-backup-${dateStr}.json`, 'application/json');
    showToast('Το backup JSON κατέβηκε!');
  });

  els.exportCsvBtn.addEventListener('click', () => {
    const enriched = enrichFillups(state.fillups);
    const csv = buildExportCSV(enriched, state.vehicles);
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadFile(csv, `kausima-${dateStr}.csv`, 'text/csv;charset=utf-8');
    showToast('Το αρχείο CSV κατέβηκε!');
  });

  els.importJsonInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseImportJSON(text);
      if (
        confirm(
          `Βρέθηκαν ${imported.fillups.length} καταχωρίσεις. Να αντικατασταθούν τα τρέχοντα δεδομένα;`
        )
      ) {
        state = await saveState(imported);
        renderAll();
        showToast('Τα δεδομένα επαναφέρθηκαν!');
      }
    } catch (err) {
      alert(err.message || 'Αποτυχία ανάγνωσης αρχείου.');
    } finally {
      e.target.value = '';
    }
  });

  els.loadDemoBtn.addEventListener('click', async () => {
    const veh = getActiveVehicle();
    const demos = createDemoFillups(veh);
    state.fillups.push(...demos);
    state = await saveState(state);
    renderAll();
    navigateTo('home');
    showToast('Προστέθηκαν 4 δείγματα γεμισμάτων!');
  });

  els.clearDataBtn.addEventListener('click', async () => {
    if (confirm('Θέλεις σίγουρα να διαγράψεις ΟΛΑ τα δεδομένα;')) {
      localStorage.removeItem('fuellog_state_v1');
      state = await saveState({});
      renderAll();
      showToast('Όλα τα δεδομένα διαγράφηκαν.');
    }
  });

  window.addEventListener('online', updateOnlineBadge);
  window.addEventListener('offline', updateOnlineBadge);
}

async function registerSW() {
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      reg.update().catch(() => {});
    } catch {
      // Service worker registration failed
    }
  }
}

async function init() {
  state = await loadState();
  bindEvents();
  updateOnlineBadge();
  renderAll();
  prepareNewForm();
  registerSW();
}

init();
