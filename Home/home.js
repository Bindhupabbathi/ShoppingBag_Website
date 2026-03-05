let product = [];
function fetchData() {
  fetch("https://dummyjson.com/products")
    .then((res) => {
      return res.json();
    })
    .then((val) => {
      // console.log(val.products);
      product = val.products;
      localStorage.setItem("allproducts", JSON.stringify(product));
      displayProduct(product);
    });
}
function displayProduct(prod) {
  let output = "";
  prod.map((val) => {
    // console.log(val);
    output += `
                <main>
                   <div id=Containers>
                        <div id=image>
                          <img src="${val.thumbnail}"/>
                        </div>
                        <div id=content>
                           <h3>${val.title}</h3>
                            <div id=container>
                                <div id="ratingBox">
                                  <p>Ratings:${val.rating}</p>
                                  <p>&#8377;${Math.round(val.price * 90)}</p>
                                </div>
                                <div id="detailBox">
                                  <p>Instock:${val.stock}</p>
                                   <button onclick="details(${val.id})">Details</button>  
                                </div>
                            </div>  
                        </div>
                    </div>
                </main>
            `;
  });
  document.getElementById("productContainer").innerHTML = output;
}
fetchData();
document
  .getElementById("search_box")
  .addEventListener("input", function searchItem(event) {
    let searchTerm = event.target.value.toLowerCase();
    let filteredProduct = product.filter((v) => {
      return (
        v.title.toLowerCase().includes(searchTerm) ||
        v.category.toLowerCase().includes(searchTerm)
      );
    });
    displayProduct(filteredProduct);
  });
function details(productId) {
  // console.log(productId);
  localStorage.setItem("productId", productId);
  window.location.href = "../viewDetails/viewDetails.html";
}
document.getElementById("login").addEventListener("click", function login(e) {
  window.location.href = "../Login/login.html";
});
