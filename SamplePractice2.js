//1
// const products = [
//   { product: "A", quantity: 10 },
//   { product: "B", quantity: 50 },
//   { product: "C", quantity: 30 },
//   { product: "D", quantity: 20 },
// ];
// // ouput = ["B", "C", "D"]
// const CheckProducts = (arr) => {
//   let products = [];
//   for (let obj of arr) {
//     if (obj.quantity > 10) {
//       products.push(obj.product);
//     }
//   }
//   return products;
// };
// const result = CheckProducts(products);
// console.log(result);

//2.
// const OrderData = [
//   { customer: "Alice", total: 150 },
//   { customer: "Bob", total: 200 },
//   { customer: "Alice", total: 50 },
//   { customer: "Bob", total: 75 },
// ];

// const CheckTotal = (arr) => {
//   let totals = {};
//   for (let obj of arr) {
//     let { customer, total } = obj;
//     if (totals[customer]) {
//       totals[customer] += obj.total;
//     } else {
//       totals[customer] = obj.total;
//     }
//   }
//   let output = [];
//   for (let customer in totals) {
//     output.push({ customer, totalSpent: totals[customer] });
//   }
//   return output;
// };
// const result = CheckTotal(OrderData);
// console.log(result);

//3. top 2 highest quantities
// const products = [
//   { product: "A", quantity: 10 },
//   { product: "B", quantity: 50 },
//   { product: "C", quantity: 30 },
//   { product: "D", quantity: 20 },
// ];

// // //output = ["B", "C"]

// const CheckHighest = (arr) => {
//   let highest = [];
//   let sortedArray = arr.sort((a, b) => b.quantity - a.quantity);
//   for (let i = 0; i < 2; i++) {
//     highest.push(sortedArray[i].product);
//   }
//   return highest;
// };
// const result = CheckHighest(products);
// console.log(result);

//4. Average Spent
// const orders = [
//   { customer: "Alice", total: 100 },
//   { customer: "Bob", total: 200 },
//   { customer: "Alice", total: 50 },
//   { customer: "Bob", total: 300 },
// ];

// // output = [
// //   { customer: 'Alice', avgSpent: 75 },
// //   { customer: 'Bob', avgSpent: 250 }
// // ]

// const averageSpent = (arr) => {
//   let totals = {};
//   let count = {};
//   for (let obj of arr) {
//     let { customer, total } = obj;
//     if (totals[customer]) {
//       totals[customer] += total;
//       count[customer] += 1;
//     } else {
//       totals[customer] = total;
//       count[customer] = 1;
//     }
//   }
//   let result = [];
//   for (let customer in totals) {
//     result.push({ customer, averageSpent: totals[customer] / count[customer] });
//   }
//   return result;
// };
// const result = averageSpent(orders);
// console.log(result);

//5.find most purchased product
const sales = [
  { product: "Pen", quantity: 10 },
  { product: "Pencil", quantity: 50 },
  { product: "Book", quantity: 30 },
  { product: "Pen", quantity: 40 },
];

// //output = { product: 'Pen', totalQuantity: 50 }
const findMostPurchased = (arr) => {
  let totals = {};
  for (let obj of arr) {
    let { product, quantity } = obj;
    if (totals[product]) {
      totals[product] += quantity;
    } else {
      totals[product] = quantity;
    }
  }
  let maxProduct = "";
  let maxQuantity = 0;
  for (let product in totals) {
    if (totals[product] > maxQuantity) {
      maxProduct = product;
      maxQuantity = totals[product];
    }
  }
  return { maxProduct, totalQuantity: maxQuantity };
};
const result = findMostPurchased(sales);
console.log(result);
