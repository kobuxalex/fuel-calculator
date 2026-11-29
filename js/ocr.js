/**
 * Image compression for custom vehicle photos and high-accuracy Odometer OCR via Tesseract.js.
 * Uses crop region + upscaling + Otsu binarization + normal & inverted passes + white margin.
 */

const TESSERACT_CDN =
  'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';

let tesseractLoadPromise = null;
let reusableWorkerPromise = null;

export function readFileAsImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Αποτυχία ανάγνωσης εικόνας.'));
    };
    img.src = url;
  });
}

export async function compressImageToDataUrl(
  file,
  { maxWidth = 720, maxHeight = 540, quality = 0.84 } = {}
) {
  const img = await readFileAsImage(file);
  const ratio = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);

  return canvas.toDataURL('image/jpeg', quality);
}

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (tesseractLoadPromise) return tesseractLoadPromise;

  tesseractLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${TESSERACT_CDN}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(window.Tesseract), { once: true });
      existing.addEventListener(
        'error',
        () => {
          tesseractLoadPromise = null;
          reject(new Error('Αποτυχία φόρτωσης μηχανής OCR.'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = TESSERACT_CDN;
    script.async = true;
    script.onload = () => {
      if (window.Tesseract) resolve(window.Tesseract);
      else reject(new Error('Το OCR δεν αρχικοποιήθηκε.'));
    };
    script.onerror = () => {
      tesseractLoadPromise = null;
      reject(
        new Error(
          'Χρειάζεται σύνδεση internet την 1η φορά για να κατέβει το OCR.'
        )
      );
    };
    document.head.appendChild(script);
  });

  return tesseractLoadPromise;
}

async function getOcrWorker(onProgress) {
  if (reusableWorkerPromise) return reusableWorkerPromise;

  reusableWorkerPromise = (async () => {
    if (onProgress) onProgress('Φόρτωση μηχανής OCR...');
    const Tesseract = await loadTesseract();
    const worker = await Tesseract.createWorker('eng', 1, {
      logger: (m) => {
        if (m.status === 'loading language traineddata' && onProgress) {
          onProgress('Λήψη γλωσσικού πακέτου (1η φορά)...');
        }
      }
    });
    return worker;
  })().catch((err) => {
    reusableWorkerPromise = null;
    throw err;
  });

  return reusableWorkerPromise;
}

/**
 * Computes Otsu's optimal binary threshold for grayscale values [0..255].
 */
function computeOtsuThreshold(grayPixels) {
  const hist = new Int32Array(256);
  for (let i = 0; i < grayPixels.length; i++) {
    hist[grayPixels[i]]++;
  }

  const total = grayPixels.length;
  let sum = 0;
  for (let t = 0; t < 256; t++) sum += t * hist[t];

  let sumB = 0;
  let wB = 0;
  let maxVar = -1;
  let threshold = 128;

  for (let t = 0; t < 256; t++) {
    wB += hist[t];
    if (wB === 0) continue;
    const wF = total - wB;
    if (wF === 0) break;

    sumB += t * hist[t];
    const mB = sumB / wB;
    const mF = (sum - sumB) / wF;
    const betweenVar = wB * wF * (mB - mF) * (mB - mF);
    if (betweenVar > maxVar) {
      maxVar = betweenVar;
      threshold = t;
    }
  }
  return threshold;
}

/**
 * Crops the image to normalized rect {x, y, w, h} in [0..1], upscales for crisp OCR,
 * pads with white border, and builds a binarized black-on-white canvas.
 */
function buildProcessedCanvas(img, cropNorm, { invert = false, softContrast = false } = {}) {
  const sx = Math.max(0, Math.round((cropNorm?.x ?? 0) * img.width));
  const sy = Math.max(0, Math.round((cropNorm?.y ?? 0) * img.height));
  const sw = Math.max(10, Math.round((cropNorm?.w ?? 1) * img.width));
  const sh = Math.max(10, Math.round((cropNorm?.h ?? 1) * img.height));

  // Target ~220px height (or cap width at 1000px) so digits are optimal size for Tesseract
  const targetH = Math.max(160, Math.min(320, sh * 2.5));
  const scale = Math.min(targetH / sh, 1000 / sw);
  const dw = Math.max(40, Math.round(sw * scale));
  const dh = Math.max(40, Math.round(sh * scale));
  const pad = 28;

  const canvas = document.createElement('canvas');
  canvas.width = dw + pad * 2;
  canvas.height = dh + pad * 2;
  const ctx = canvas.getContext('2d');

  // White margin around cropped digits dramatically improves Tesseract accuracy
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sw, sh, pad, pad, dw, dh);

  const imgData = ctx.getImageData(pad, pad, dw, dh);
  const d = imgData.data;
  const grays = new Uint8Array(dw * dh);

  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    let g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
    if (invert) g = 255 - g;
    grays[p] = g;
  }

  if (softContrast) {
    // High-contrast grayscale without hard binarization (helpful for anti-aliased LCDs)
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      const v = Math.min(255, Math.max(0, Math.round((grays[p] - 128) * 1.7 + 128)));
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
    }
  } else {
    const thr = computeOtsuThreshold(grays);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      const v = grays[p] >= thr ? 255 : 0;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
    }
  }

  ctx.putImageData(imgData, pad, pad);
  return canvas;
}

export function extractOdometerCandidates(
  rawText,
  { lastOdometer = null, mode = 'odometer' } = {}
) {
  const text = String(rawText || '').replace(/[oO]/g, '0').replace(/[lI|]/g, '1');
  const lines = text.split(/[\r\n]+/).map((l) => l.trim()).filter(Boolean);
  const candidateScores = new Map();

  const addCandidate = (num, bonus = 0) => {
    if (!Number.isFinite(num) || num <= 0) return;
    const prev = candidateScores.get(num) ?? -999;
    if (bonus > prev) candidateScores.set(num, bonus);
  };

  for (const line of lines) {
    // Full line digits collapsed (e.g. "1 2 4 5 8 0" -> 124580)
    const lineDigits = line.replace(/[^\d]/g, '');
    if (mode === 'odometer' && lineDigits.length >= 4 && lineDigits.length <= 7) {
      addCandidate(Number(lineDigits), 25);
    }

    const tokens = line.match(/\d[\d.,\s]{0,11}\d|\d+/g) || [];
    for (const tok of tokens) {
      const trimmed = tok.trim();
      const groupedMatch = trimmed.match(/^(\d{1,3})[.\s,](\d{3})$/);
      if (groupedMatch) {
        addCandidate(Number(`${groupedMatch[1]}${groupedMatch[2]}`), 20);
      }

      const digitsOnly = trimmed.replace(/[^\d]/g, '');
      if (digitsOnly.length >= 2 && digitsOnly.length <= 7) {
        addCandidate(Number(digitsOnly), 10);
      }

      if (mode === 'trip') {
        const dec = Number(trimmed.replace(/\s+/g, '').replace(',', '.'));
        if (Number.isFinite(dec) && dec > 0 && dec < 5000) {
          addCandidate(Math.round(dec * 10) / 10, 22);
        }
      }
    }
  }

  const list = [...candidateScores.entries()].map(([num, bonus]) => ({ num, bonus }));
  if (list.length === 0) return [];

  list.sort((a, b) => {
    const score = ({ num, bonus }) => {
      if (mode === 'trip') {
        if (num >= 10 && num <= 2000) return bonus + 100 - Math.abs(num - 400) * 0.01;
        return bonus + 10;
      }
      let s = bonus;
      if (num >= 1000 && num <= 999999) s += 55;
      if (num >= 10000 && num <= 600000) s += 25;
      // Penalize typical speedometer round numbers (20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240)
      if (num <= 260 && num % 10 === 0) s -= 40;
      if (lastOdometer != null && lastOdometer > 0) {
        if (num >= lastOdometer && num <= lastOdometer + 15000) s += 120;
        else if (num >= lastOdometer) s += 70;
      }
      return s + String(Math.round(num)).length * 3;
    };
    return score(b) - score(a);
  });

  return list.slice(0, 5).map((item) => item.num);
}

/**
 * Runs multi-pass OCR (normal + inverted) on a cropped image element or File.
 */
export async function recognizeOdometerFromRegion(
  img,
  cropNorm = { x: 0, y: 0, w: 1, h: 1 },
  { lastOdometer = null, mode = 'odometer', polarity = 'auto', onProgress } = {}
) {
  const worker = await getOcrWorker(onProgress);

  const passes = [];
  if (polarity === 'light-on-dark') {
    passes.push({ label: 'Ανεστραμμένο (φωτεινά ψηφία)', invert: true, softContrast: false, psm: '7' });
    passes.push({ label: 'Ανεστραμμένο (απαλό)', invert: true, softContrast: true, psm: '6' });
  } else if (polarity === 'dark-on-light') {
    passes.push({ label: 'Κανονικό (σκούρα ψηφία)', invert: false, softContrast: false, psm: '7' });
    passes.push({ label: 'Κανονικό (απαλό)', invert: false, softContrast: true, psm: '6' });
  } else {
    // Auto: try both dark-on-light AND light-on-dark (most modern cars have white/amber digits on dark LCD)
    passes.push({ label: 'Σκούρο φόντο', invert: true, softContrast: false, psm: '7' });
    passes.push({ label: 'Φωτεινό φόντο', invert: false, softContrast: false, psm: '7' });
    passes.push({ label: 'Μπλοκ', invert: true, softContrast: true, psm: '6' });
  }

  const candidateTotals = new Map();
  let bestPassDebugCanvas = null;

  for (let i = 0; i < passes.length; i++) {
    const pass = passes[i];
    if (onProgress) {
      onProgress(`Ανάγνωση (${i + 1}/${passes.length})...`);
    }

    const canvas = buildProcessedCanvas(img, cropNorm, pass);
    if (!bestPassDebugCanvas) bestPassDebugCanvas = canvas;

    await worker.setParameters({
      tessedit_char_whitelist: '0123456789., ',
      tessedit_pageseg_mode: pass.psm
    });

    const result = await worker.recognize(canvas);
    const rawText = result?.data?.text || '';
    const conf = Number(result?.data?.confidence) || 0;
    const found = extractOdometerCandidates(rawText, { lastOdometer, mode });

    found.forEach((num, idx) => {
      const rankWeight = Math.max(10, conf) + (found.length - idx) * 15;
      candidateTotals.set(num, (candidateTotals.get(num) || 0) + rankWeight);
    });
  }

  // Re-rank pooled candidates across all passes using domain heuristics + multi-pass agreement
  const pooled = [...candidateTotals.entries()]
    .sort((a, b) => {
      const score = ([num, weight]) => {
        let s = weight;
        if (mode === 'odometer') {
          if (num >= 1000 && num <= 999999) s += 80;
          if (num >= 10000 && num <= 600000) s += 30;
          if (lastOdometer != null && lastOdometer > 0) {
            if (num >= lastOdometer && num <= lastOdometer + 15000) s += 160;
            else if (num >= lastOdometer) s += 80;
          }
        } else if (num >= 10 && num <= 2000) {
          s += 90;
        }
        return s;
      };
      return score(b) - score(a);
    })
    .map(([num]) => num)
    .slice(0, 5);

  return {
    candidates: pooled,
    bestValue: pooled.length > 0 ? pooled[0] : null,
    previewDataUrl: bestPassDebugCanvas ? bestPassDebugCanvas.toDataURL('image/png') : ''
  };
}
