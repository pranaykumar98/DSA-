// const products = [
//   { product: "A", quantity: 10 },
//   { product: "B", quantity: 50 },
//   { product: "C", quantity: 30 },
//   { product: "D", quantity: 20 },
// ];
// // output:

// // ["B", "C", "D"]

// const checkproducts = (products) => {
//   let productCheck = [];
//   for (let obj of products) {
//     if (obj?.quantity >= 20) {
//       productCheck.push(obj?.product);
//     }
//   }
//   return productCheck;
// };
// const result = checkproducts(products);
// console.log(result);

const ordersData = [
  { customer: "Alice", total: 150 },
  { customer: "Bob", total: 200 },
  { customer: "Alice", total: 50 },
  { customer: "Bob", total: 75 },
];

const CheckTotal = (ordersData) => {
  let totals = {};
  for (let order of ordersData) {
    let { customer, total } = order;
    if (totals[customer]) {
      totals[customer] += total;
    } else {
      totals[customer] = total;
    }
  }
  let result = [];
  for (let customer in totals) {
    result.push({ customer, totalSpent: totals[customer] });
  }
  return result;
};
const result = CheckTotal(ordersData);
console.log(result);
