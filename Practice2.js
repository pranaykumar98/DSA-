//18. Armstrong
// const ArmStrong = (number) => {
//   let sum = 0;
//   number = number.toString();
//   for (let i = 0; i < number.length; i++) {
//     sum += Math.pow(number[i], number.length);
//   }
//   if (sum === parseInt(number)) {
//     return `${number} is a Armstrong number`;
//   } else {
//     return `${number} is not a Armstrong number`;
//   }
// };
// const result = ArmStrong(153);
// console.log(result);

const { Dumbbell } = require("lucide-react");

//17. Addupto
// const AddUpTo = (n) => {
//   return (n * (n + 1)) / 2;
// };
// const result = AddUpTo(5);
// console.log(result);

//16. Find Missing Numbers
// const missingNo = (arr, n) => {
//   let total = (n * (n + 1)) / 2;
//   let sum = arr.reduce((acc, n) => acc + n, 0);
//   let result = total - sum;
//   return result;
// };
// const result = missingNo([1, 2, 4, 5, 6], 6);
// console.log(result);

//15. ValidAnagram
// const ValidAnagram = (firstWord, secondWord) => {
//   let lookup = {};
//   if (firstWord.length !== secondWord.length) {
//     return false;
//   }
//   for (let i = 0; i < firstWord.length; i++) {
//     let letter = firstWord[i];
//     lookup[letter] = (lookup[letter] || 0) + 1;
//   }
//   for (let i = 0; i < secondWord.length; i++) {
//     let letter = secondWord[i];
//     if (!lookup[letter]) {
//       return false;
//     }
//     lookup[letter] -= 1;
//   }
//   return true;
// };
// const result = ValidAnagram("silent", "listen");
// console.log(result);

//14. Factorial
// const factorial = (n) => {
//   return n <= 1 ? 1 : n * factorial(n - 1);
// };
// const result = factorial(5);
// console.log(result);

//13. Remove Duplicates
// const removeDuplicates = (arr) => {
//   return [...new Set(arr)];
// };
// const result = removeDuplicates([1, 2, 2, 2, 4, 4, 5, 67, 7, 7, 8]);
// console.log(result);

//12. unique numbers
// const uniqueNumbers = (arr) => {
//   let count = {};
//   let uniqueNumbers = [];
//   for (let val of arr) {
//     count[val] = (count[val] || 0) + 1;
//   }
//   for (let val in count) {
//     if (count[val] === 1) {
//       uniqueNumbers.push(val);
//     }
//   }
//   return uniqueNumbers;
// };
// const result = uniqueNumbers([1, 2, 3, 4, 4, 4, 5, 5, 66, 6, 6, 7]);
// console.log(result);

//11. Flatten the nested array
// const flatten = (arr) => {
//   return arr.flat(Infinity);
// };
// const result = flatten([1, 2, [4, [2, 4], 5], 3]);
// console.log(result);

//10. Sum of even numbers
// const sumOfEvenNumbers = (arr) => {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       sum += arr[i];
//     }
//   }
//   return sum;
// };
// const result = sumOfEvenNumbers([1, 2, 4, 5, 6, 7, 8, 9, 10]);
// console.log(result);

//9. Palindrome
// const Palindrome = (word) => {
//   let reverse = "";
//   word = word.toLowerCase();
//   for (let i = word.length - 1; i >= 0; i--) {
//     reverse += word[i];
//   }
//   if (reverse === word) {
//     return true;
//   } else {
//     return false;
//   }
// };
// const result = Palindrome("Madam");
// console.log(result);

//8. find the duplicates in an array
// const duplicates = (arr) => {
//   let count = {};
//   let duplicates = [];
//   for (let val of arr) {
//     count[val] = (count[val] || 0) + 1;
//   }
//   for (let val in count) {
//     if (count[val] > 1) {
//       duplicates.push(val);
//     }
//   }
//   return duplicates;
// };
// const result = duplicates([1, 2, 2, 4, 4, 5, 56, 6, 2, 7, 8, 9]);
// console.log(result);

//7. Print count greater than 1
// const greaterThan = (word) => {
//   let count = {};
//   let frequency = [];
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   for (let char in count) {
//     if (count[char] > 1) {
//       frequency.push(char);
//     }
//   }
//   return frequency;
// };
// const result = greaterThan("Hellooooo");
// console.log(result);

//6. Occurance of chars
// const occurance = (word) => {
//   let count = {};
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   return count;
// };
// const result = occurance("helloooo");
// console.log(result);

//5. Reverse a string
// const reverse = (word) => {
//   let reverse = "";
//   for (let i = word.length - 1; i >= 0; i--) {
//     reverse += word[i];
//   }
//   return reverse;
// };
// const result = reverse("Hello");
// console.log(result);

//4. GCD
// const gcd = (a, b) => {
//   return b === 0 ? a : gcd(b, a % b);
// };
// const result = gcd(2, 20);
// console.log(result);

//3. Reverse a number
// const reverse = (number) => {
//   let reverse = 0;
//   while (number > 0) {
//     let last = number % 10;
//     reverse = 10 * reverse + last;
//     number = Math.floor(number / 10);
//   }
//   return reverse;
// };
// const result = reverse(12345);
// console.log(result);

//2. second highest
// const secondHighest = (arr) => {
//   let highest = 0;
//   let secondHighest = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (highest < arr[i]) {
//       secondHighest = highest;
//       highest = arr[i];
//     } else if (secondHighest < arr[i]) {
//       secondHighest = arr[i];
//     }
//   }
//   return secondHighest;
// };
// const result = secondHighest([10, 20, 15]);
// console.log(result);

//1. Prime Numbers
// const PrimeNumber = (number) => {
//   if (number <= 1) {
//     return false;
//   }
//   for (let i = 2; i < number; i++) {
//     if (number % i === 0) {
//       return false;
//     }
//   }
//   return true;
// };
// const result = PrimeNumber(17);
// console.log(result);
