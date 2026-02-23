reverseArr = (arr) => {
  //   let result = [];
  //   for (let i = arr.length - 1; i >= 0; i--) {
  //     result.push(arr[i]);
  //   }
  //   return result;

  // return arr.reduce((acc, val) => {
  //   acc.unshift(val);

  //   return acc;
  // }, []);
  // val.concat(acc), [];

  return arr.reduceRight((acc, val) => acc.concat(val), []);

  //   let left = 0;
  //   let right = arr.length - 1;
  //   while (left < right) {
  //     [arr[left], arr[right]] = [arr[right], arr[left]];
  //     left++;
  //     right--;
  //   }
  //   return arr;
  // return arr.reverse();
};

console.log(reverseArr([1, 2, 3, 4, 5])); // [5, 4, 3, 2, 1]
