// Given two strings s and t, return true if the two strings are anagrams of each other, otherwise return false.

// An anagram is a string that contains the exact same characters as another string, but the order of the characters can be different.
//  1st solution by using sorting
// function isAnagram(s, t) {
//   if (s?.length !== t?.length) return false;
//   return this.getSortedString(s) === this.getSortedString(t);
// }

// getSortedString = (str) => {
//   return str.split("").sort().join();
// };

// console.log(isAnagram("anagram", "nagaram")); // true
// console.log(isAnagram("rat", "car")); // false

//  2nd solution by using hash map

function isAnagram(s, t) {
  if (s?.length !== t?.length) return false;
  const countS = {};
  const countT = {};
  for (let i = 0; i < s?.length; i++) {
    countS[s[i]] = (countS[s[i]] || 0) + 1;
    countT[t[i]] = (countT[t[i]] || 0) + 1;
  }
  for (let key in countS) {
    if (countS[key] !== countT[key]) {
      return false;
    }
  }
  return true;
}

console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car")); // false
