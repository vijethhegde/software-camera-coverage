function reverseString(str) {
  // 1st
  //   let strArr = str.split("");
  //   let result = [];
  //   for (let i = strArr.length - 1; i >= 0; i--) {
  //     result.push(strArr[i]);
  //   }

  //   return result.join("");

  //2nd
  //   return [...str].reduceRight((acc, val) => acc + val, "");
  //   return [...str].reduce((acc, val) => val + acc, "");
  //   return str.split("").reverse().join("");
  return [...str].reverse().join("");
}

console.log(reverseString("hello")); // "olleh"
console.log(reverseString("world")); // "dlrow"
