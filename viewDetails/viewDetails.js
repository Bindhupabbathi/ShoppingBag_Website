document.addEventListener("DOMContentLoaded", () => {
  let productDetails = document.getElementById("productDetails");
  let allproducts = JSON.parse(localStorage.getItem("allproducts"));
  let productId = localStorage.getItem("productId");
  // console.log(allproducts);
  // console.log(productId);
  if (allproducts && productId) {
    let selectedProduct = allproducts.find((v) => {
      return v.id == productId;
    });
    if (selectedProduct) {
      productDetails.innerHTML = `
        <main>
        <div id="data_info">
        <div><img src="${selectedProduct.thumbnail}"></div>
        <div><h4>${selectedProduct.title}</h4>
        <p><strong>Brand:${selectedProduct.brand}</strong></p>
        <p><strong>Category:</strong>${selectedProduct.category}</p>
        <p><strong>Description:</strong>${selectedProduct.description}</p>
        <p><strong>Price:<i class="fa-solid fa-indian-rupee-sign"></i></strong>${Math.round(selectedProduct.price * 90)}</p>
        <button id="b1">Add to Cart</button>&nbsp <button id="b2">Back to Home</button></div>
        </div>
        <hr>
        <div id="customer_reviews">
        <h1>Customer Reviews</h1>
        <hr>
        <div>${selectedProduct.reviews.map(
          (i) => `
          <p>${"❤️".repeat(i.rating)}${"🖤".repeat(5 - i.rating)}</p>
          <p>${i.comment}</p>
          <p>By <b>${i.reviewername}</b>on ${new Date(i.date).toString()}</p>
          <hr>`,
        )}</div></div>
        </main>
        `;
      document.getElementById("b2").addEventListener("click", () => {
        window.location.href = "../Home/home.html";
      });
      document.getElementById("b1").addEventListener("click", () => {
        addToCart(selectedProduct);
      });
    } else {
      productDetails.innerHTML = `<p>Product not Available.......</p>`;
    }
  } else {
    productDetails.innerHTML = `<p>Product not found.......</p>`;
  }
});

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product added successfully..");
}
