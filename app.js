const products = [
  {name:"चावल (5kg)",price:240,category:"किराना",image:"🍚"},
  {name:"आटा (5kg)",price:170,category:"किराना",image:"🌾"},
  {name:"टमाटर (1kg)",price:27,category:"सब्जियाँ",image:"🍅"},
  {name:"स्पोर्ट्स जूते",price:749,category:"जूते",image:"👟"},
  {name:"सुंदर शर्ट",price:399,category:"कपड़े",image:"👕"},
  {name:"लड्डू",price:180,category:"मिठाई",image:"🍬"},
  {name:"सफाई सामान",price:120,category:"घरेलू सामान",image:"🧴"},
  {name:"मोबाइल",price:5999,category:"इलेक्ट्रॉनिक्स",image:"📱"}
];

let cart = [];

function showProducts(list) {
  const area = document.getElementById("productList");
  area.innerHTML = "";

  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    const image = document.createElement("div");
    image.className = "product-image";
    image.textContent = p.image;

    const name = document.createElement("h3");
    name.textContent = p.name;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = "₹" + p.price;

    const button = document.createElement("button");
    button.textContent = "🛒 कार्ट में जोड़ें";
    button.addEventListener("click", () => addToCart(p));

    card.append(image, name, price, button);
    area.appendChild(card);
  });
}

function addToCart(product) {
  cart.push(product);
  document.getElementById("cartCount").textContent = cart.length;
  alert(product.name + " कार्ट में जुड़ गया!");
}

document.getElementById("searchInput").addEventListener("input", function() {
  const value = this.value.toLowerCase();
  showProducts(products.filter(p => p.name.toLowerCase().includes(value)));
});

document.querySelectorAll(".categories button").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    showProducts(
      category === "सभी"
      ? products
      : products.filter(p => p.category === category)
    );
    document.getElementById("products").scrollIntoView();
  });
});

showProducts(products);
