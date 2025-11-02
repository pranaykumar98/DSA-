// const products = [
//   { product: "A", quantity: 10 },
//   { product: "B", quantity: 50 },
//   { product: "C", quantity: 30 },
//   { product: "D", quantity: 20 },
// ];

// // ouput = ["B", "C", "D"]

// const CheckProducts = (arr) => {
//   let result = [];
//   for (let obj of arr) {
//     if (obj.quantity > 10) {
//       result.push(obj.product);
//     }
//   }
//   return result;
// };
// const result = CheckProducts(products);
// console.log(result);

// const OrderData = [
//   { customer: "Alice", total: 150 },
//   { customer: "Bob", total: 200 },
//   { customer: "Alice", total: 50 },
//   { customer: "Bob", total: 75 },
// ];

// const CheckOrder = (arr) => {
//   let totals = {};
//   for (let obj of arr) {
//     let { customer, total } = obj;
//     if (totals[customer]) {
//       totals[customer] += total;
//     } else {
//       totals[customer] = total;
//     }
//   }
//   let result = [];
//   for (let customer in totals) {
//     result.push({ customer, totalSpent: totals[customer] });
//   }
//   return result;
// };
// const result = CheckOrder(OrderData);
// console.log(result);

//3. top 2 highest quantities
const products = [
  { product: "A", quantity: 10 },
  { product: "B", quantity: 50 },
  { product: "C", quantity: 30 },
  { product: "D", quantity: 20 },
];

// // //output = ["B", "C"]

const highest = (arr) => {
  let output = [];

  let sortedArray = arr.sort((a, b) => b.quantity - a.quantity);
  for (let i = 0; i < 2; i++) {
    output.push(sortedArray[i].quantity);
  }

  return output;
};
const result = highest(products);
console.log(result);
