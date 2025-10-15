/**
 * Merge overlapping intervals (classic 1D interval merge)
 */
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let [s, e] of intervals.slice(1)) {
    let last = merged[merged.length - 1];
    if (s <= last[1]) last[1] = Math.max(last[1], e);
    else merged.push([s, e]);
  }
  return merged;
}

/**
 * Check if merged intervals fully cover a target range
 */
function isFullyCovered(merged, target) {
  const [tStart, tEnd] = target;
  let coverage = tStart;
  for (let [s, e] of merged) {
    if (s > coverage) return false;
    coverage = Math.max(coverage, e);
    if (coverage >= tEnd) return true;
  }
  return coverage >= tEnd;
}

/**
 * Check 2D camera coverage
 */
function canBuildSoftwareCameraDebug(desired, cameras) {
  const [distStart, distEnd] = desired.dist;
  let currentDist = distStart;

  cameras.sort((a, b) => a.dist[0] - b.dist[0]);

  while (currentDist < distEnd) {
    const overlapping = cameras.filter(
      (c) => c.dist[0] <= currentDist && c.dist[1] >= currentDist
    );

    if (!overlapping.length) {
      return false;
    }

    const mergedLight = mergeIntervals(overlapping.map((c) => c.light));
    if (!isFullyCovered(mergedLight, desired.light)) {
      return false;
    }

    const nextDist = Math.max(...overlapping.map((c) => c.dist[1]));
    if (nextDist === currentDist) {
      return false;
    }
    currentDist = nextDist;
  }

  return true;
}

// ------------------- Example Usage ------------------- //

const desired = { dist: [0, 100], light: [0, 100] };

const cameras1 = [
  { dist: [0, 50], light: [0, 100] },
  { dist: [50, 100], light: [0, 100] },
];

const cameras2 = [
  { dist: [0, 40], light: [0, 100] },
  { dist: [60, 100], light: [0, 100] },
];

const cameras3 = [
  { dist: [0, 50], light: [0, 50] },
  { dist: [50, 100], light: [50, 100] },
];

console.log("\n--- cameras1 ---");
console.log(canBuildSoftwareCameraDebug(desired, cameras1));

console.log("\n--- cameras2 ---");
console.log(canBuildSoftwareCameraDebug(desired, cameras2));

console.log("\n--- cameras3 ---");
console.log(canBuildSoftwareCameraDebug(desired, cameras3));
