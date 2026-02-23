//Contains Duplicate
// Given an integer array nums, return true if any value appears more than once in the array, otherwise return false.

let nums = [1, 6, 7];
var checkDuplicate = duplicateCheck(nums);
function duplicateCheck(nums) {
  // 1 approch

  const seen = new Set(nums);
  for (const i of nums) {
    if (seen.has(i)) return true;
  }
  return false;

  // 2nd approch

  // const seen = new Set();
  // const res = [];
  // return nums?.some((i) => {
  //   // has method will check element present in arr or set
  //   if (seen.has(i)) return true;
  //   // add method will add the element to set
  //   seen.add(i);
  //   res.push(i);
  //   console.log(seen, res);
  //   return false;
  // });

  // 3 approch
  // const seen = new Set(nums);
  // // here size will define the length of the set
  // return seen?.size !== nums?.length;
}

console.log(checkDuplicate);
