//1. Prime Numner
// const isPrime = (number) => {
//   if (number <= 1) {
//     return `${number} is not a Prime Number`;
//   }
//   for (let i = 2; i < number; i++) {
//     if (number % i === 0) {
//       return `${number} is not a Prime Number`;
//     }
//   }
//   return `${number} is a Prime Number`;
// };
// const result = isPrime(17);
// console.log(result);

//2.second highest number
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
// const result = secondHighest([1, 2, 3, 4, 5, 6, 7, 8, 10]);
// console.log(result);

//3. Reverse Number
// const Reverse = (number) => {
//   let numberCopy = number;
//   number = Math.abs(number);
//   let reverse = 0;
//   while (number > 0) {
//     let last = number % 10;
//     reverse = 10 * reverse + last;
//     number = Math.floor(number / 10);
//   }
//   return numberCopy < 0 ? -reverse : reverse;
// };
// const result = Reverse(-12345);
// console.log(result);

//4. gcd
// const gcd = (a, b) => {
//   return b === 0 ? a : gcd(b, a % b);
// };
// const result = gcd(20, 2);
// console.log(result);

//5. Reverse a string
// const reverse = (word) => {
//   let reverse = ""
//   for(let i=word.length - 1; i>=0; i--){
//     reverse += word[i]
//   }
//   return reverse
// }
// const result = reverse("Hello")
// console.log(result)

//6.occurance of chars
// const occurance = (word) => {
//   let count = {};
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   return count;
// };
// const result = occurance("HEEEEElllllloooo");
// console.log(result);

//7. Print count greater than 1
// const greaterThan = (word) => {
//   let count = {};
//   let filtered = {};
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   for (let char in count) {
//     if (count[char] > 1) {
//       filtered[char] = count[char];
//     }
//   }
//   return filtered;
// };
// const result = greaterThan("HelloChecking");
// console.log(result);

//8. Find the duplicates in an array
// let duplicates = (arr) => {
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
// const result = duplicates([1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 5]);
// console.log(result);

//9. Palindrome
// const palindrome = (word) => {
//   word = word.toLowerCase();
//   let reverse = "";
//   for (let i = word.length - 1; i >= 0; i--) {
//     reverse += word[i];
//   }
//   if (reverse === word) {
//     return true;
//   } else {
//     return false;
//   }
// };
// const result = palindrome("Madam");
// console.log(result);

//10. sum of even numbers
// const sumOfEvenNumbers = (arr) => {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       sum += arr[i];
//     }
//   }
//   return sum;
// };
// const result = sumOfEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9]);
// console.log(result);

//11. flatten nested array
// const flatten = (arr) => {
//   return arr.flat(Infinity);
// };
// const result = flatten([1, 4, [3, 5], [1, 5]]);
// console.log(result);

//12. Unique Numbers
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
// const result = uniqueNumbers([
//   1, 2, 3, 5, 5, 6, 3, 3, 1, 4, 5, 5, 6, 6, 6, 6, 43, 2,
// ]);
// console.log(result);

//13. Remove Duplicates
// const duplicates = (arr) => {
//   let count = {};
//   let nonDuplicates = [];
//   for (let val of arr) {
//     count[val] = (count[val] || 0) + 1;
//   }
//   for (let val in count) {
//     if (count[val] === 1) {
//       nonDuplicates.push(val);
//     }
//   }
//   return nonDuplicates;
// };
// const result = duplicates([1, 2, 2, 3, 3, 3, 5, 5, 6, 7, 72, 6]);
// console.log(result);

//14. Factorial
// const factorial = (n) => {
//   return n <= 1 ? 1 : n * factorial(n - 1);
// };
// const result = factorial(5);
// console.log(result);

//15. Valid Anagram
// const anagram = (firstWord, secondWord) => {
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
//     } else {
//       lookup[letter] -= 1;
//     }
//   }
//   return true;
// };
// const result = anagram("silent", "listen");
// console.log(result);

//16. findmissingnumber
// const findMissingNumbers = (arr, n) => {
//   let total = (n * (n + 1)) / 2;
//   let sum = arr.reduce((acc, n) => acc + n, 0);
//   const result = total - sum;
//   return result;
// };
// const result = findMissingNumbers([1, 2, 3, 4, 5], 6);
// console.log(result);

//17, Addupto
// const addUpto = (n) => {
//   return (n * (n + 1)) / 2;
// };
// const result = addUpto(5);
// console.log(result);

//18. Armstrong
// const ArmStrong = (number) => {
//   let sum = 0;
//   number = number.toString();
//   for (let i = 0; i < number.length; i++) {
//     sum += Math.pow(number[i], number.length);
//   }
//   if (sum === parseInt(number)) {
//     return `${number} is a Armstrong`;
//   } else {
//     return `${number} is not a Armstrong`;
//   }
// };
// const result = ArmStrong(153);
// console.log(result);
