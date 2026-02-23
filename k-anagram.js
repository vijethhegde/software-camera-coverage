function kAnagram(s, t, k) {
  if (s?.length !== t?.length) return false;

  const countS = {};
  const countT = {};
  for (let i = 0; i < s?.length; i++) {
    countS[s[i]] = (countS[s[i]] || 0) + 1;
    countT[t[i]] = (countT[t[i]] || 0) + 1;
  }

  let changesNeed = 0;
  for (let key in countS) {
    let freqS = countS[key];
    let freqT = countT[key] || 0;

    if (freqS > freqT) {
      changesNeed += freqS - freqT;
    }

    console.log(freqS, freqT);
  }

  console.log(countS, countT, changesNeed);

  return changesNeed <= k;
}

console.log(kAnagram("anagram", "grammer", 3));
