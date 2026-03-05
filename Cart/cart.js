document.addEventListener("DOMContentLoaded", () => {
  displayCart();
});
function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart"));
  let cartContent = document.getElementById("cartContent");
  let totalPrice = document.getElementById("totalPrice");
  //   console.log(cart);
  //   console.log(cartContent);
  //   console.log(totalPrice);
  cartContent.innerHTML = ``;
  let totalBill = 0;
  if (cart.length == 0) {
    cartContent.innerHTML = `
    <div id="gif">
    <p>Your cart is Empty,start shopping</p>
    <img src="https://media0.giphy.com/media/v1.Y2lkPTZjMDliOTUyZzd1ZWVpMjVoc3k5Z214YWs0ZWUyYjFnZzdmcTMwZmxoNzdsZWE0ciZlcD12MV9naWZzX3NlYXJjaCZjdD1n/yzDNdo4s1oGw7jEu24/200.gif" alt="gif"></div>`;
  }
  cart.map((product, i) => {
    totalBill += Math.floor(product.price * 90);
    console.log(product, i);
    let newProd = document.createElement("div");
    newProd.setAttribute("class", "prod-info");
    newProd.innerHTML = `
    <div id="details">
    <div id="cartcards">
    <div><img src="${product.thumbnail}"></div>
        <div id="info"><h3>${product.title}</h3>
        <p>Category:${product.category}</p>
        <p>ReturnPolicy:${product.returnPolicy}</p>
        <p>Shipping Information:${product.shippingInformation}</p>
        <p>Stock:${product.stock}</p>
         <p>Warranty Information:${product.warrantyInformation}</p>
        <p><strong>Price:</strong><i class="fa-solid fa-indian-rupee-sign"></i>${Math.round(product.price * 90)}</p>
        <button onclick="removeButton(${i})">Remove</button>
      </div>
    </div>`;
    cartContent.append(newProd);
    document.getElementById("totalPrice").innerHTML =
      `<p>TotalPrice:${totalBill}</p>`;
  });
}

function removeButton(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
