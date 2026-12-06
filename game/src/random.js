// A tiny seeded random generator, so the screenshots are the same every run.
// One job: deterministic randomness for waves, gulls and sparks.
export function mulberry32(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick one element of an array with a seeded random function.
export function pickRandom(random, list) {
  return list[Math.floor(random() * list.length)];
}
