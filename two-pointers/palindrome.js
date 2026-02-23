// Given a string s, return true if it is a palindrome, otherwise return false.

// A palindrome is a string that reads the same forward and backward. It is also case-insensitive and ignores all non-alphanumeric characters.

// Note: Alphanumeric characters consist of letters (A-Z, a-z) and numbers (0-9).

// sol1

isPalindrome = (s) => {
  s = s.toLowerCase().replace(/[^a-z0-9]/gi, "");
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (s[left] !== s[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;

  //sol2

  // const cleanStr = s?.replace(/[^a-z0-9]/gi, '')?.toLowerCase();
  // console.log(cleanStr);
  // return cleanStr === [...cleanStr].reverse().join('');
};

console.log(isPalindrome("Was it a car or a cat I saw?"));
