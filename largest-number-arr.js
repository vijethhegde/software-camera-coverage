// find 2nd largest number in an array
// 1.
// const findSecondLargest = (arr) => {
//   if (arr?.length < 2)
//     return console.warn("Array must contain at least 2 elements");
//   //   let arrSet = [...new Set(arr)].sort().reverse();
//   let arrSet = [...new Set(arr)].sort((a, b) => b - a);
//   console.log(arrSet);
//   return arrSet[1];
// };

//2nd.

function findSecondLargest(arr) {
  if (arr?.length < 2)
    return console.warn("Array must contain at least 2 elements");
  let largest = Math.max(...arr);
  return Math.max(...arr.filter((num) => num === largest));
}

// 3rd.

// function findSecondLargest(arr) {
//   if (arr?.length < 2) {
//     return console.warn("Array must contain at least 2 elements");
//   }
//   let firstLar = -Infinity;
//   let secondLar = -Infinity;
//   for (let n of arr) {
//     if (n > firstLar) {
//       secondLar = firstLar;
//       firstLar = n;
//     } else if (n > secondLar && n < firstLar) {
//       secondLar = n;
//     }
//   }
//   return secondLar === -Infinity
//     ? console.log("No second largest number")
//     : secondLar;
// }

// //for first largest number
// function findFirstLargest(arr) {
//   if (!arr?.length) {
//     return console.warn("Array must contain at least 1 element");
//   }
//   let firstLar = -Infinity;
//   for (let n of arr) {
//     if (n > firstLar) {
//       firstLar = n;
//     }
//   }
//   return firstLar === -Infinity
//     ? console.log("No first largest number")
//     : firstLar;
// }

console.log(findSecondLargest([1, 2, 3, 4, 5])); // 4
// console.log(findFirstLargest([5, 5, 5, 5])); //
