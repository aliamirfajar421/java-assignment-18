const products = [
  {
    title: "Smart Phone",
    variations: [
      { color: "Black", price: 50000, quantity: 5 },
      { color: "Blue", price: 52000, quantity: 3 },
      { color: "Red", price: 48000, quantity: 2 }
    ],
    reviews: [
      { rating: 4, status: true },
      { rating: 5, status: true },
      { rating: 3, status: false }
    ]
  },
  {
    title: "Laptop",
    variations: [
      { color: "Gray", price: 120000, quantity: 4 },
      { color: "Silver", price: 130000, quantity: 6 }
    ],
    reviews: [
      { rating: 5, status: true },
      { rating: 4, status: true }
    ]
  }
];


let product = products[0];


console.log("Q1 Product Title:", product.title);


let totalQuantity = 0;

for (let i = 0; i < product.variations.length; i++) {
  totalQuantity += product.variations[i].quantity;
}

console.log("Q2 Total Quantity:", totalQuantity);


let ratingSum = 0;

for (let i = 0; i < product.reviews.length; i++) {
  ratingSum += product.reviews[i].rating;
}

let averageRating = ratingSum / product.reviews.length;
console.log("Q3 Average Rating:", averageRating);


let approvedReviews = 0;

for (let i = 0; i < product.reviews.length; i++) {
  if (product.reviews[i].status === true) {
    approvedReviews++;
  }
}

console.log("Q4 Approved Reviews:", approvedReviews);


let highestPrice = product.variations[0].price;

for (let i = 1; i < product.variations.length; i++) {
  if (product.variations[i].price > highestPrice) {
    highestPrice = product.variations[i].price;
  }
}

console.log("Q5 Most Expensive Variation Price:", highestPrice);


let totalStock = 0;

for (let i = 0; i < products.length; i++) {
  for (let j = 0; j < products[i].variations.length; j++) {
    totalStock += products[i].variations[j].quantity;
  }
}

console.log("Q6 Total Quantity of All Products:", totalStock);


console.log("Q7 Average Rating Per Product:");

for (let i = 0; i < products.length; i++) {
  let sum = 0;

  for (let j = 0; j < products[i].reviews.length; j++) {
    sum += products[i].reviews[j].rating;
  }

  let avg = sum / products[i].reviews.length;
  console.log(products[i].title + ":", avg);
}


let maxStock = 0;
let maxStockProduct = "";

for (let i = 0; i < products.length; i++) {
  let productStock = 0;

  for (let j = 0; j < products[i].variations.length; j++) {
    productStock += products[i].variations[j].quantity;
  }

  if (productStock > maxStock) {
    maxStock = productStock;
    maxStockProduct = products[i].title;
  }
}

console.log("Q8 Product With Highest Stock:", maxStockProduct);


let totalApproved = 0;

for (let i = 0; i < products.length; i++) {
  for (let j = 0; j < products[i].reviews.length; j++) {
    if (products[i].reviews[j].status === true) {
      totalApproved++;
    }
  }
}

console.log("Q9 Total Approved Reviews:", totalApproved);