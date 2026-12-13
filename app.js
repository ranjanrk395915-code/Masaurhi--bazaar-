const products = [
  {
    name: "चावल (5kg)", price: 240, oldPrice: 280,
    category: "किराना", off: "14%",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500"
  },
  {
    name: "आटा (5kg)", price: 170, oldPrice: 200,
    category: "किराना", off: "15%",
    image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=500"
  },
  {
    name: "टमाटर (1kg)", price: 27, oldPrice: 35,
    category: "सब्जियाँ", off: "23%",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
  },
  {
    name: "स्पोर्ट्स जूते", price: 749, oldPrice: 999,
    category: "जूते", off: "25%",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    name: "सुंदर शर्ट", price: 399, oldPrice: 499,
    category: "कपड़े", off: "20%",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    name: "मिठाई", price: 180, oldPrice: 220,
    category: "मिठाई", off: "18%",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
  },
  {
    name: "घरेलू सामान", price: 120, oldPrice: 150,
    category: "घरेलू सामान", off: "20%",
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500"
  },
  {
    name: "मोबाइल", price: 5999, oldPrice: 6999,
    category: "इलेक्ट्रॉनिक्स", off: "14%",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  }
];

let cart = [];

function showProducts(list) {
  const area = document.getElementById("productList");
  area.innerHTML = "";

  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    const photo = document.createElement("div");
    photo.className = "photo-box";

    const discount = document.createElement("span");
    discount.className = "discount";
    discount.textContent = p.off + " OFF";

    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name;
    img.loading = "lazy";

    photo.append(img, discount);

    const name = document.createElement("h3");
    name.textContent = p.name;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = "₹" + p.price;

    const old = document.createElement("del");
    old.textContent = "₹" + p.oldPrice;

    const button = document.createElement("button");
    button.textContent = "🛒 कार्ट में जोड़ें";
    button.onclick = () => addToCart(p);

    card.append(photo, name, price, old, button);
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
  showProducts(products.filter(p =>
    p.name.toLowerCase().includes(value)
  ));
});

document.querySelectorAll(".categories button").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    showProducts(category === "सभी"
      ? products
      : products.filter(p => p.category === category)
    );
    document.getElementById("products").scrollIntoView();
  });
});

showProducts(products);
