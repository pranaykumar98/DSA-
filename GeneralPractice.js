//1. isPrime Number

// const isPrime = (number) => {
//   if (number <= 1) {
//     return "not a prime number";
//   }

//   for (let i = 2; i < number; i++) {
//     if (number % i === 0) {
//       return `${number} Not a prime number`;
//     }
//   }
//   return `${number} is a Prime Number`;
// };
// const result = isPrime(7);

// console.log(result);

//2. Second Highest Number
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
// const arr = [10, 20, 15];
// const result = secondHighest(arr);
// console.log(result);

//3. Reverse Number
// const reverse = (number) => {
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
// const result = reverse(54321);
// console.log(result);

//4. GCD
// const gcd = (a, b) => {
//   return b === 0 ? a : gcd(b, a % b);
// };
// const result = gcd(2, 8);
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

//6. occurance of chars

// const occurance = (word) => {
//   let count = {};
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   return count;
// };
// const result = occurance("Hello");
// console.log(result);

//7. Print count greater than 1

// const countoftwo = (word) => {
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
// const result = countoftwo("Helllooooo");
// console.log(result);

//8. find duplicates in an array
// const findDuplicates = (arr) => {
//   let count = {};
//   let duplicates = [];
//   for (let val of arr) {
//     count[val] = (count[val] || 0) + 1;
//     if (count[val] === 2) {
//       duplicates.push(val);
//     }
//   }
//   return duplicates;
// };
// const result = findDuplicates([1, 3, 3, 3, 4, 4, 5, 6, 8, 8, 9, 9, 9, 9]);
// console.log(result);

//9. Palindrome

// const Palindrome = (str) => {
//   str = str.toLowerCase();
//   let rev = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     rev += str[i];
//   }
//   return rev;
// };
// const result = Palindrome("Madam");
// console.log(result);

//10. Sum of even numbers
// const evenNumbers = (arr) => {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       sum += arr[i];
//     }
//   }
//   return sum;
// };
// const result = evenNumbers([1, 2, 3, 4, 5, 5, 6]);
// console.log(result);

//11. Flatten nested array
// const flatten = (arr) => {
//   return arr.flat(Infinity);
// };
// const result = flatten([1, [1, 2, [4, [6], 5], 3], 2]);
// console.log(result);

//12. Unique Numbers
// const nonDuplicates = (arr) => {
//   let count = {};
//   let nonDuplicates = [];
//   for (let val of arr) {
//     count[val] = (count[val] || 0) + 1;
//     if (count[val] === 1) {
//       nonDuplicates.push(val);
//     }
//   }
//   return nonDuplicates;
// };
// const result = nonDuplicates([1, 2, 3, 4, 4, 5, 5, 6, 6, 67, 7, 7, 8]);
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

// const result = duplicates([1, 1, 1, 2, 3, 4, 5, 5, 6, 6, 8, 9, 12, 1, 3, 4, 5]);
// console.log(result);

//14. Factorial

// const factorial = (n) => {
//   return n <= 1 ? 1 : n * factorial(n - 1);
// };
// const result = factorial(6);
// console.log(result);

//15. Valid Anagram
// const anagram = (first, second) => {
//   let lookup = {};
//   if (first.length !== second.length) {
//     return false;
//   }
//   for (let i = 0; i < first.length; i++) {
//     let letter = first[i];
//     lookup[letter] = (lookup[letter] || 0) + 1;
//   }
//   for (let i = 0; i < second.length; i++) {
//     let letter = second[i];
//     if (!lookup[letter]) {
//       return false;
//     } else {
//       lookup[letter] -= 1;
//     }
//   }
//   return true;
// };

// const result = anagram("hello", "bello");
// console.log(result);

//16. findMissingNumber
// const findMissingNumber = (arr, n) => {
//   let total = (n * (n + 1)) / 2;
//   let sum = arr.reduce((acc, n) => acc + n, 0);
//   return total - sum;
// };
// const result = findMissingNumber([1, 2, 4, 5, 6], 6);
// console.log(result);

//17 Add upto
// const addUpTo = (n) => {
//   return (n * (n + 1)) / 2;
// };
// console.log(addUpTo(7));

//18. ArmStrong
// const ArmStrong = (number) => {
//   let sum = 0;
//   number = number.toString();
//   for (let i = 0; i < number.length; i++) {
//     sum += Math.pow(number[i], number.length);
//   }
//   if (sum === parseInt(number)) {
//     return `${number} is ArmStrong`;
//   } else {
//     return `${number} is not ArmStrong`;
//   }
// };
// const result = ArmStrong(153);
// console.log(result);
