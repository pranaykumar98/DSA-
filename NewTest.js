//test
const products = ["a", "b", "c", "d"];

const result = products.map((product) => {
  if (product === "a") {
    console.log("e");
  } else {
    console.log(product);
  }
});
console.log(result);
