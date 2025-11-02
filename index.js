//1.prime number in js, A prime number is divisible only by 1 and itself.

// const uniqueNumber = 3;

// function checkISPrime(number) {
//   if (number % 2 !== 0) {
//     console.log(`${number} is a Prime Number`);
//   } else {
//     console.log(`${number} is not a Prime Number`);
//   }
// }
// checkISPrime(uniqueNumber);

//2.GCD (Greatest Common Divisor)
// function gcd(a, b) {
//   return b === 0 ? a : gcd(b, a % b);
// }
// const result = gcd(2, 4);
// console.log("result", result);

//3. Reverse The Digits Of A Number
// function reverseNumber(num) {
//   let reversed = 0;
//   let sign = 1;
//   if (num < 0) {
//     sign = -1;
//     num = -num;
//   }
//   while (num > 0) {
//     let digit = num % 10;
//     reversed = reversed * 10 + digit;
//     num = (num - digit) / 10;
//     // console.log("reversed", num);
//   }
//   return reversed * sign;
// }
// console.log(reverseNumber(654321));
// console.log(reverseNumber(-5678));
// console.log(reverseNumber(0));

//reverse the number
// function reverseNumber(num) {
//   return parseInt(num.toString().split("").reverse().join("")) * Math.sign(num);
// }

// function reverseNums(nums) {
//   return (
//     parseInt(nums.toString().split("").reverse().join("")) * Math.sign(nums)
//   );
// }
// console.log("reverse", reverseNums(65321));

// function reverseNums(nums) {

//   return parseInt(nums.toString().split("").reverse().join("") * Math.sign(nums))
// }
// console.log(reverseNums(654321));

// finding second Highest or Highest value of an array.
// const arr = [6,5,4,6,34,5,8,9]
// const FindHigherItem = (arr) =>{
//     var highest = 0;
//     var secondHighest = 0;
//     // var mini = arr[0]
//     for(var i = 0; i<=arr.length-1; i++){
//         if(highest < arr[i]){
//             secondHighest = highest;
//             highest = arr[i];
//         }else if(secondHighest < arr[i]){
//             secondHighest = arr[i]
//         }
//     }
//     return secondHighest
// }
// const { name } = require("tar/lib/types")
// const highestNumber = FindHigherItem(arr)
// console.log(highestNumber)

// const arr = [6, 5, 4, 6, 5, 8, 9, 40];

// console.log("arr", arr.length);
// let highestNumber = 0;
// let myhighestnos = [];
// for (let i = 0; i <= arr.length - 1; i++) {
//   if (arr[i] > highestNumber) {
//     highestNumber = arr[i];
//     myhighestnos.push(highestNumber);
//   }
// }
// console.log("myhighestnos", myhighestnos);
// console.log("highestNumber", myhighestnos.sort());
// let serialNos = myhighestnos.sort();
// console.log(serialNos[1]);

// function factorial(n) {
//   return n <= 1 ? 1 : n * factorial(n - 1);
// }

// console.log("qwerty", factorial(5));

//armstrong number check
function isArmStrong(num) {
  console.log("num", num);
}
console.log("isArmStrong", isArmStrong("153"));
