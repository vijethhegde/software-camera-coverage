// count occerance of charcater in string

function charOccurrenceCount(str) {
  //   const count = {};
  //   for (let c of str) {
  //     count[c] = (count[c] || 0) + 1;
  //   }
  //   return count;

  // below is for counting specific character occurrence then take one more parameter char
  //   return str.split(char)?.length - 1;
  return [...str].reduce((acc, c) => {
    acc[c] = (acc[c] || 0) + 1;
    return acc;
  }, {});
}
console.log(charOccurrenceCount("hello")); // { h: 1, e: 1, l: 2, o: 1 }
console.log(charOccurrenceCount("world")); // { w: 1, o: 1

// console.log(charOccurrenceCount("hello", "l")); // 2
