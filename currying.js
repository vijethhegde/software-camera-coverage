function x(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(x(5)(7)(78));

// function sum(a, b, c) {
//     return a + b + c;
// }
// console.log(sum(5, 7, 78));

//  Q2: Evaluate a mathematical operation using currying

// function evaluate(operation) {
//   return function (a) {
//     return function (b) {
//       switch (operation) {
//         case "add":
//           return a + b;
//         case "subtract":
//           return a - b;
//         case "multiply":
//           return a * b;
//         case "divide":
//           return a / b;
//         default:
//           console.error("Invalid operation");
//       }
//     };
//   };
// }

// const add = evaluate("add");
// const subtract = evaluate("subtract");
// const multiply = evaluate("multiply");
// console.log(evaluate("multiply")(80)(5));

// // Q3: infinite currying

// function add(a) {
//   return function (b) {
//     if (b) return add(a + b);
//     return a;
//   };
// }

// console.log(add(5)(7)(8)()); // 20

// Q4: Convert function (a,b,c,d) to a curried function means function(a)(b)(c)(d)
function curry(func) {
  return function curried(...args) {
    if (args?.length >= func?.length) return func(...args);
    return function nextArg(...next) {
      return curried(...args, ...next);
    };
  };
}

const sum = (a, b, c, d, e) => {
  return a + b + c + d + e;
};
const curriedSum = curry(sum);
console.log(curriedSum(1)(2)(3)(4)(5)); // 15
console.log(curriedSum(2)(3)(4)(6)(9)); // 15
