// let a = [1,2,3];
// let b = a;
// b.push(4)

const x = { a: 1 };
const y = { b: 2 };
const result = { ...x, ...y, b: 3 }; // Merging two objects

console.log(result);
