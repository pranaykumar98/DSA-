// 1. Prime Number - Prime Number is only divisle by 1 or itself

// function checkPrimeNumber(num) {
//   if (num % 2 !== 0) {
//     console.log(`${num} is a prime number`);
//   } else {
//     console.log(`${num} is not a prime number`);
//   }
// }
// checkPrimeNumber(4);

//2. finding the second highest value of an array

// const findSecondHighest = (arr) => {
//   let highest = 0;
//   let secondHeighest = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (highest < arr[i]) {
//       secondHeighest = highest;
//       highest = arr[i];
//     } else if (secondHeighest < arr[i]) {
//       secondHeighest = arr[i];
//     }
//   }
//   return secondHeighest;
// };
// const arr = [10, 20, 15];
// const result = findSecondHighest(arr);
// console.log(result);

//3 .reverse the number
// const reverse = (x) => {
//   let xcopy = x;
//   x = Math.abs(x);
//   let rev = 0;
//   while (x > 0) {
//     let last = x % 10;
//     rev = 10 * rev + last;
//     x = Math.floor(x / 10);
//   }
//   return xcopy < 0 ? -rev : rev;
// };

// const result = reverse(-123);
// console.log(result);

//4. gcd
// const gcd = (a, b) => {
//   return b === 0 ? a : gcd(b, a % b);
// };
// const result = gcd(2, 4);
// console.log(result);

//5. reverse string

// const reverseString = (word) => {
//   let reverse = "";
//   for (let i = word.length - 1; i >= 0; i--) {
//     reverse += word[i];
//   }
//   return reverse;
// };

// const result = reverseString("Pranay");
// console.log(result);

//6. count occurances of characaters
// const countChars = (word) => {
//   const map = {};
//   for (let char of word) {
//     map[char] = (map[char] || 0) + 1;
//   }
//   return map;
// };
// const result = countChars("Toyota");
// console.log(result);

//7. find duplicates in an array
// const findDuplicates = (arr) => {
//   let frequency = {};
//   let duplicates = [];
//   for (let val of arr) {
//     frequency[val] = (frequency[val] || 0) + 1;
//     if (frequency[val] === 2) {
//       duplicates.push(val);
//     }
//   }
//   return duplicates;
// };
// const result = findDuplicates([1, 2, 2, 4, 4, 4, 4, 4, 4]);
// console.log(result);

//8. Palindrome
// const isPalindrome = (str) => {
//   str = str.toLowerCase();
//   let rev = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     rev += str[i];
//   }
//   if (str === rev) {
//     return true;
//   } else {
//     return false;
//   }
// };
// const result = isPalindrome("Madam");
// console.log(result);

//9. sum of even numbers

// const sumOfEven = (arr) => {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       sum += arr[i];
//     }
//   }
//   return sum;
// };
// const result = sumOfEven([1, 2, 3, 4, 45, 6, 8, 10]);
// console.log(result);

//10. flatten nested array
// const flattenArray = (arr) => {
//   return arr.flat(Infinity);
// };
// console.log(flattenArray([1, [2, [3, 4], 5]]));

//11. Remove Duplicates
const arr = [1, 2, 2, 3, 3, 4];
const unique = [...new Set(arr)];
console.log(unique);
