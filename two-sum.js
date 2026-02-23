//Given an array of integers nums and an integer target, return the indices i and j such that nums[i] + nums[j] == target and i != j.

// You may assume that every input has exactly one pair of indices i and j that satisfy the condition.

// Return the answer with the smaller index first.

// Example 1:

// Input:
// nums = [3,4,5,6], target = 7

// Output: [0,1]
// Explanation: nums[0] + nums[1] == 7, so we return [0, 1].

// sol 1 : HashMAp
// a)
// function twoSum(nums, target) {
//   //   const prevMap = new Map();
//   //   for (let i of nums) {
//   //     console.log(i);
//   //     const diff = target - i;
//   //     if (prevMap.has(diff)) {
//   //       return [prevMap.get(diff), nums.indexOf(i)];
//   //     }
//   //     prevMap.set(i, nums.indexOf(i));
//   //   }
//  // b)
//   const prevMap = {};
//   for (let [i, n] of nums.entries()) {
//     const diff = target - n;
//     if (diff in prevMap) {
//       return [prevMap[diff], i];
//     }
//     prevMap[n] = i;
//   }
// }

// sol2: brutteforce
function twoSum(nums, target) {
  for (let i = 0; i < nums?.length; i++) {
    for (let j = i + 1; j < nums?.length; j++) {
      if (target - nums[i] === nums[j] || nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
}

console.log(twoSum([3, 4, 5, 6], 7)); // [0, 1]
console.log(twoSum([2, 7, 11, 15], 22)); // [1, 3]
