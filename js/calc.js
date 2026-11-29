/**
 * Pure calculation utilities for FuelLog.
 * Handles odometer & trip modes, partial fill-ups, station averages, and monthly breakdowns.
 */

export function enrichFillups(fillups) {
  const sorted = [...fillups].sort((a, b) => {
    const timeDiff = new Date(a.date).getTime() - new Date(b.date).getTime();
    if (timeDiff !== 0) return timeDiff;
    if (a.odometerKm != null && b.odometerKm != null) {
      return a.odometerKm - b.odometerKm;
    }
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });

  let lastOdometer = null;
  let lastFullOdometer = null;
  let pendingLiters = 0;
  let pendingEur = 0;
  let pendingTripKm = 0;
  let hasPriorFullOrTrip = false;

  const enriched = sorted.map((entry) => {
    const pricePerLiter =
      entry.liters > 0 && entry.amountEur > 0
        ? entry.amountEur / entry.liters
        : entry.pricePerLiter || 0;

    let distanceKm = null;
    if (entry.kmMode === 'trip' && entry.tripKm != null && entry.tripKm > 0) {
      distanceKm = entry.tripKm;
    } else if (entry.odometerKm != null && lastOdometer != null) {
      const diff = entry.odometerKm - lastOdometer;
      if (diff > 0) distanceKm = diff;
    }

    if (entry.odometerKm != null) {
      lastOdometer = entry.odometerKm;
    }

    let litersPer100km = null;
    let costPer100km = null;
    let cycleDistanceKm = null;
    let cycleLiters = null;
    let cycleEur = null;

    if (entry.fullTank) {
      let cycleDistance = null;

      if (entry.kmMode === 'trip' && entry.tripKm != null && entry.tripKm > 0) {
        cycleDistance = pendingTripKm + entry.tripKm;
      } else if (entry.odometerKm != null && lastFullOdometer != null) {
        const odoDiff = entry.odometerKm - lastFullOdometer;
        if (odoDiff > 0) cycleDistance = odoDiff;
      } else if (distanceKm != null && distanceKm > 0 && hasPriorFullOrTrip) {
        cycleDistance = pendingTripKm + distanceKm;
      }

      const usedLiters = pendingLiters + entry.liters;
      const usedEur = pendingEur + entry.amountEur;

      if (cycleDistance != null && cycleDistance > 0 && usedLiters > 0) {
        cycleDistanceKm = cycleDistance;
        cycleLiters = usedLiters;
        cycleEur = usedEur;
        litersPer100km = (usedLiters / cycleDistance) * 100;
        if (usedEur > 0) {
          costPer100km = (usedEur / cycleDistance) * 100;
        }
      }

      pendingLiters = 0;
      pendingEur = 0;
      pendingTripKm = 0;
      hasPriorFullOrTrip = true;
      lastFullOdometer = entry.odometerKm != null ? entry.odometerKm : null;
    } else {
      // Partial fill-up: accumulate only once a full-tank or trip baseline exists
      if (hasPriorFullOrTrip || (entry.kmMode === 'trip' && entry.tripKm > 0)) {
        pendingLiters += entry.liters;
        pendingEur += entry.amountEur;
        if (distanceKm != null) pendingTripKm += distanceKm;
        hasPriorFullOrTrip = true;
      }
    }

    return {
      ...entry,
      pricePerLiter,
      distanceKm,
      cycleDistanceKm,
      cycleLiters,
      cycleEur,
      litersPer100km,
      costPer100km
    };
  });

  return enriched;
}

export function computeSummary(enrichedFillups, now = new Date()) {
  const count = enrichedFillups.length;
  const totalEur = enrichedFillups.reduce((sum, f) => sum + f.amountEur, 0);
  const totalLiters = enrichedFillups.reduce((sum, f) => sum + f.liters, 0);
  const avgPricePerLiter = totalLiters > 0 ? totalEur / totalLiters : null;

  const totalDistanceKm = enrichedFillups.reduce(
    (sum, f) => sum + (f.distanceKm != null && f.distanceKm > 0 ? f.distanceKm : 0),
    0
  );

  const consumptionEntries = enrichedFillups.filter(
    (f) =>
      f.litersPer100km != null &&
      f.litersPer100km > 0 &&
      f.litersPer100km < 50 &&
      f.cycleDistanceKm > 0
  );
  const totalCycleDist = consumptionEntries.reduce((s, f) => s + f.cycleDistanceKm, 0);
  const totalCycleLiters = consumptionEntries.reduce((s, f) => s + f.cycleLiters, 0);
  const totalCycleEur = consumptionEntries.reduce((s, f) => s + (f.cycleEur || 0), 0);

  const avgConsumption =
    totalCycleDist > 0 && totalCycleLiters > 0
      ? (totalCycleLiters / totalCycleDist) * 100
      : null;

  const avgCostPer100km =
    totalCycleDist > 0 && totalCycleEur > 0
      ? (totalCycleEur / totalCycleDist) * 100
      : null;

  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const currentYear = String(now.getFullYear());

  const monthEntries = enrichedFillups.filter(
    (f) => (f.date || '').slice(0, 7) === currentMonthKey
  );
  const monthEur = monthEntries.reduce((s, f) => s + f.amountEur, 0);
  const monthLiters = monthEntries.reduce((s, f) => s + f.liters, 0);
  const monthKm = monthEntries.reduce((s, f) => s + (f.distanceKm || 0), 0);

  const yearEntries = enrichedFillups.filter(
    (f) => (f.date || '').slice(0, 4) === currentYear
  );
  const yearEur = yearEntries.reduce((s, f) => s + f.amountEur, 0);

  const latest = count > 0 ? enrichedFillups[count - 1] : null;
  const latestWithConsumption =
    consumptionEntries.length > 0
      ? consumptionEntries[consumptionEntries.length - 1]
      : null;

  const latestOdometer = [...enrichedFillups]
    .reverse()
    .find((f) => f.odometerKm != null)?.odometerKm ?? null;

  return {
    count,
    totalEur,
    totalLiters,
    totalDistanceKm,
    avgPricePerLiter,
    avgConsumption,
    avgCostPer100km,
    monthEur,
    monthLiters,
    monthKm,
    monthCount: monthEntries.length,
    yearEur,
    latest,
    latestWithConsumption,
    latestOdometer
  };
}

export function computeStationStats(enrichedFillups) {
  const map = new Map();

  for (const f of enrichedFillups) {
    const rawName = (f.station || '').trim();
    if (!rawName) continue;
    const key = rawName.toLocaleLowerCase('el-GR');

    if (!map.has(key)) {
      map.set(key, {
        name: rawName,
        visits: 0,
        totalEur: 0,
        totalLiters: 0,
        consumptionSum: 0,
        consumptionCount: 0,
        lastDate: f.date,
        lastPrice: f.pricePerLiter
      });
    }

    const item = map.get(key);
    item.visits += 1;
    item.totalEur += f.amountEur;
    item.totalLiters += f.liters;
    if (f.litersPer100km != null && f.litersPer100km > 0 && f.litersPer100km < 50) {
      item.consumptionSum += f.litersPer100km;
      item.consumptionCount += 1;
    }
    if (new Date(f.date) >= new Date(item.lastDate)) {
      item.lastDate = f.date;
      item.lastPrice = f.pricePerLiter;
      item.name = rawName;
    }
  }

  return [...map.values()]
    .map((s) => ({
      ...s,
      avgPricePerLiter: s.totalLiters > 0 ? s.totalEur / s.totalLiters : 0,
      avgConsumption:
        s.consumptionCount > 0 ? s.consumptionSum / s.consumptionCount : null
    }))
    .sort((a, b) => b.visits - a.visits || a.avgPricePerLiter - b.avgPricePerLiter);
}

export function computeMonthlyBreakdown(enrichedFillups, monthsLimit = 6) {
  const map = new Map();
  for (const f of enrichedFillups) {
    const key = (f.date || '').slice(0, 7);
    if (!key) continue;
    if (!map.has(key)) {
      map.set(key, { key, totalEur: 0, totalLiters: 0, distanceKm: 0, count: 0 });
    }
    const bucket = map.get(key);
    bucket.totalEur += f.amountEur;
    bucket.totalLiters += f.liters;
    bucket.distanceKm += f.distanceKm || 0;
    bucket.count += 1;
  }

  return [...map.values()]
    .sort((a, b) => a.key.localeCompare(b.key))
    .slice(-monthsLimit);
}

export function getRecentStations(fillups, limit = 8) {
  const sorted = [...fillups].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const seen = new Set();
  const result = [];
  for (const f of sorted) {
    const name = (f.station || '').trim();
    if (!name) continue;
    const key = name.toLocaleLowerCase('el-GR');
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(name);
    if (result.length >= limit) break;
  }
  return result;
}
