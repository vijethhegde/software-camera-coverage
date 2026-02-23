function factorial(num) {
  //   if (num < 0) return "Invalid input";
  //   let result = 1;
  //   for (let i = 2; i <= num; i++) {
  //     result *= i;
  //   }

  //   return result;

  if (num < 0) return "Invalid input";
  return num <= 1 ? 1 : num * factorial(num - 1);
}
console.log(factorial(-5)); // 120S
