//18. Armstrong
// const armstrong = (number) => {
//   number = number.toString();
//   let sum = 0;
//   for (let i = 0; i < number.length; i++) {
//     sum += Math.pow(number[i], number.length);
//   }
//   if (sum === parseInt(number)) {
//     return `${number} is a Armstrong`;
//   } else {
//     return `${number} is not a Armstrong`;
//   }
// };
// const result = armstrong(153);
// console.log(result);

//17. addupto
// const addUpto = (n) => {
//   return (n * (n + 1)) / 2;
// };
// const result = addUpto(5);
// console.log(result);

//16. find missing numbers
// const missingNumbers = (arr, n) => {
//   let total = (n * (n + 1)) / 2;
//   let sum = arr.reduce((acc, n) => acc + n, 0);
//   let result = total - sum;
//   return result;
// };
// const result = missingNumbers([1, 6, 3, 4, 5], 6);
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

//14. factorial
// const factorial = (n) => {
//   return n <= 1 ? 1 : n * factorial(n - 1);
// };
// const result = factorial(6);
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
// const result = duplicates([1, 2, 2, 3, 4, 4, 5, 5, 6]);
// console.log(result);

//12. Unique Numbers
// const uniqueNumbers = (arr) => {
//   return [...new Set(arr)];
// };
// const result = uniqueNumbers([
//   1, 2, 2, 3, 4, 4, 5, 6, 67, 7, 7, 8, 99, 1, 1, 2, 3, 45,
// ]);
// console.log(result);

//11. Flatten Array
// const flatten = (arr) => {
//   return arr.flat(Infinity);
// };
// const result = flatten([1, [2, 5, [4, 5, [1, 8], 6], 6], 5]);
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
// const result = sumOfEvenNumbers([1, 2, 3, 4, 5, 6]);
// console.log(result);

//9. Palindrome
// const Palindrome = (word) => {
//   let reverse = "";
//   word = word.toLowerCase();
//   for (let i = word.length - 1; i >= 0; i--) {
//     reverse += word[i];
//   }
//   return reverse;
// };
// const result = Palindrome("Madam");
// console.log(result);

//8. find duplicates in the array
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
// const result = duplicates([1, 2, 2, 3, 4, 5, 5, 6, 6]);
// console.log(result);

//7. Print count greater than 1
// const greaterThan = (word) => {
//   let count = {};
//   let occurance = [];
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   for (let char in count) {
//     if (count[char] > 1) {
//       occurance.push(char);
//     }
//   }
//   return occurance;
// };
// const result = greaterThan("HEEEEELLLLOOO");
// console.log(result);

//6. Occuarnace of chars
// const occurance = (word) => {
//   let count = {};
//   for (let char of word) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   return count;
// };
// const result = occurance("Heleleoeo");
// console.log(result);

//5. reverse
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

//3. Reverse Number
// const reverseNumber = (number) => {
//   let reverse = 0;
//   while (number > 0) {
//     let last = number % 10;
//     reverse = 10 * reverse + last;
//     number = Math.floor(number / 10);
//   }
//   return reverse;
// };
// const result = reverseNumber(12345);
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
// const result = highestNumber([1, 2, 3, 445, 5, 5, 6, 78, 99]);
// console.log(result);

//1. Prime Numbers
// const isPrime = (num) => {
//   if (num <= 1) {
//     return `${num} is not prime`;
//   }
//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       return `${num} is not prime`;
//     }
//   }
//   return `${num} is  prime`;
// };
// const result = isPrime(15);
// console.log(result);

//Practice

// Example
const rotateInTriplets = (arr) => {
  let chunks = [];
  for (let i = 0; i < arr.length; i += 3) {
    chunks.push(arr.slice(i, i + 3));
  }
  const reversedChunks = chunks.map((chunk) => chunk.reverse());
  const result = reversedChunks.flat();
  return result;
};

const input = [1, 2, 3, 4, 5, 6, 7, 8, 9];
rotateInTriplets(input);
