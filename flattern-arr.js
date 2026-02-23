flatterArr = (arr) => {
  //   return [].concat(
  //     ...arr.map((item) => (Array.isArray(item) ? flatterArr(item) : item))
  //   );

  //   return arr.reduce(
  //     (acc, item) =>
  //       Array.isArray(item) ? acc.concat(flatterArr(item)) : acc.concat(item),
  //     []
  //   );

  //   return arr.flat(Infinity);

  //   let result = [];
  //   for (let item of arr) {
  //     if (Array.isArray(item)) {
  //       result = result.concat(flatterArr(item));
  //     } else {
  //       result.push(item);
  //     }
  //   }
  //   return result;

  let stack = [...arr];
  let result = [];
  while (stack.length) {
    const last = stack.pop();
    if (Array.isArray(last)) {
      stack.push(...last);
    } else {
      result.push(last);
    }
  }
  return result.reverse();
};

console.log(flatterArr([1, 2, [3, 4, [5, [6]]], 7, [[[8]]]])); // [1, 2, 3, 4, 5, 6, 7, 8]S
