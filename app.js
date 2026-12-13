const products = [
  {name:"चावल", price:60, emoji:"🍚"},
  {name:"आटा", price:35, emoji:"🌾"},
  {name:"सब्जियाँ", price:30, emoji:"🥦"},
  {name:"मिठाई", price:220, emoji:"🍬"},
  {name:"कपड़े", price:399, emoji:"👕"},
  {name:"जूते", price:299, emoji:"👟"}
];

const main = document.querySelector("main");

const section = document.createElement("section");
section.innerHTML = `
  <h2>हमारे सामान</h2>
  <div id="product-list" class="categories"></div>
  <h2>आपका कार्ट: <span id="cart-count">0</span></h2>
  <div id="cart-list"></div>
`;

main.appendChild(section);

let cart = [];

const list = document.getElementById("product-list");

products.forEach((product, index) => {
  const item = document.createElement("div");
  item.innerHTML = `
    <div style="font-size:35px">${product.emoji}</div>
    <b>${product.name}</b>
    <p>₹${product.price}</p>
    <button>कार्ट में जोड़ें</button>
  `;

  item.querySelector("button").onclick = () => {
    cart.push(product);
    updateCart();
  };

  list.appendChild(item);
});

function updateCart() {
  document.getElementById("cart-count").textContent =
    cart.length;

  document.getElementById("cart-list").innerHTML =
    cart.map(item =>
      `<p>${item.name} - ₹${item.price}</p>`
    ).join("") +
    `<b>कुल: ₹${cart.reduce((sum,item) =>
      sum + item.price, 0)}</b>`;
}
