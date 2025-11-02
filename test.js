// const myArray = [2, 4, 6, 8, 12, 42, 1, 0, 22, 28];

// let maxNumber = myArray[0];

// for (let i = 1; i < myArray.length; i++) {
//   if (myArray[i] > maxNumber) {
//     maxNumber = myArray[i];
//   }
// }

// console.log(maxNumber);

const myArray = [2, 4, 6, 8, 12, 42, 1, 0, 22, 28];
console.log("df", myArray.length);
let maxNumber = myArray[0];

for (let i = 1; i < myArray.length; i++) {
  console.log("i", myArray[i]);
  if (myArray[i] > maxNumber) {
    maxNumber = myArray[i];
  }
}
console.log("max", maxNumber);
