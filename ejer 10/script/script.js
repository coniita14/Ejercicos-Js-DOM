const productForm = document.querySelector(".productForm");
const productTableBody = document.querySelector(".productTable tbody");
const deleteLastBtn = document.querySelector(".deleteLastBtn");

document.addEventListener("DOMContentLoaded", () => {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  products.forEach((product) => {
    productTableBody.innerHTML += `<tr><td>${
      product.name
    }</td><td>$${parseFloat(product.price).toFixed(2)}</td></tr>`;
  });
});

productForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const productName = document.querySelector("#productName").value;
  const productPrice = document.querySelector("#productPrice").value;

  productTableBody.innerHTML += `<tr><td>${productName}</td><td>$${parseFloat(
    productPrice
  ).toFixed(2)}</td></tr>`;

  const products = JSON.parse(localStorage.getItem("products")) || [];
  products.push({ name: productName, price: productPrice });
  localStorage.setItem("products", JSON.stringify(products));
});

deleteLastBtn.addEventListener("click", function () {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  if (products.length > 0) {
    products.pop();
    localStorage.setItem("products", JSON.stringify(products));

    const lastRow = productTableBody.lastElementChild;
    if (lastRow) {
      lastRow.remove();
    }
  }
});
