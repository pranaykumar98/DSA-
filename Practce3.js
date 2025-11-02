//1. Prime Numbers
// const isPrime = (number) => {
//   if (number <= 1) {
//     return `${number} is not a prime number`;
//   }
//   for (let i = 2; i < number; i++) {
//     if (number % i === 0) {
//       return `${number} is not a prime number`;
//     }
//   }
//   return `${number} is a prime number`;
// };
// const result = isPrime(13);
// console.log(result);

//2. Highest Number
// const highestNumber = (arr) => {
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
// const result = highestNumber([1, 2, 3, 4, 5, 56, 6, 7, 8, 88, 99]);
// console.log(result);

//3. Reverse Number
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

//4. gcd
// const gcd = (a, b) => {
//   return b === 0 ? a : gcd(b, a % b);
// };
// const result = gcd(2, 20);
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

//6. Occurance of chars
// const occurance = (word) => {
//   let count = {};
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   return count;
// };
// const result = occurance("hello");
// console.log(result);

//7. Print count greater than 1
// const greaterThan = (word) => {
//   let count = {};
//   let frequencies = [];
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   for (let val in count) {
//     if (count[val] > 1) {
//       frequencies.push(val);
//     }
//   }
//   return frequencies;
// };
// const result = greaterThan("Heeeellooooo");
// console.log(result);

//8. find the duplicates in the array
// let duplicates = (arr) => {
//   let count = {};
//   const duplicates = [];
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
// const result = duplicates([
//   1, 2, 3, 4, 45, 5, 6, 77, 7, 88, 8, 8, 9, 9, 9, 10, 10,
// ]);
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

//10. Sum of Even Numbers
// const sumOfEvenNumbers = (arr) => {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       sum += arr[i];
//     }
//   }
//   return sum;
// };
// const result = sumOfEvenNumbers([12, 4, 6, 8, 2, 3, 4, 5, 7]);
// console.log(result);

//11. Flatten nested array
// const flatten = (arr) => {
//   return arr.flat(Infinity);
// };
// const result = flatten([1, [2, 4, 6, [12, 4], 8], 4]);
// console.log(result);

//12. Unique Numbers
// const uniqueNumbers = (arr) => {
//   return [...new Set(arr)];
// };
// const result = uniqueNumbers([1, 2, 3, 45, 4, 4, 5, 6, 7, 7, 8, 8, 2, 1]);
// console.log(result);

//13. Remove Duplicates
// const removeDuplicates = (arr) => {
//   let count = {};
//   let removedDuplicate = [];
//   for (let val of arr) {
//     count[val] = (count[val] || 0) + 1;
//   }
//   for (let val in count) {
//     if (count[val] === 1) {
//       removedDuplicate.push(val);
//     }
//   }
//   return removedDuplicate;
// };
// const result = removeDuplicates([1, 1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 8]);
// console.log(result);

//14. factorial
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

//16. find missing number
// const findMissingNumbers = (arr, n) => {
//   let total = (n * (n + 1)) / 2;
//   let sum = arr.reduce((acc, n) => acc + n, 0);
//   let result = total - sum;
//   return result;
// };
// const result = findMissingNumbers([1, 2, 3, 5, 4], 6);
// console.log(result);

//17. Add upto
// const addUpto = (n) => {
//   return (n * (n + 1)) / 2;
// };
// const result = addUpto(5);
// console.log(result);

//18. armstrong
const armstrong = (number) => {
  number = number.toString();
  let sum = 0;
  for (let i = 0; i < number.length; i++) {
    sum += Math.pow(number[i], number.length);
  }
  if (sum === parseInt(number)) {
    return `${number} is a Armstrong`;
  } else {
    return `${number} is not a Armstrong`;
  }
};
const result = armstrong(153);
console.log(result);
