// EDIT THIS LIST to change the products shown on your website.
const products = [
  {id:1,name:"The Everyday Oxford",category:"Shirts",price:1299,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Classic Linen Shirt",category:"Shirts",price:1499,tag:"NEW",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Essential Crew Tee",category:"T-shirts",price:699,tag:"EVERYDAY",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Relaxed Fit T-shirt",category:"T-shirts",price:799,tag:"POPULAR",image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Modern Chino Trousers",category:"Trousers",price:1599,tag:"NEW",image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"The Weekend Shirt",category:"Shirts",price:1199,tag:"EASY STYLE",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Classic Black Tee",category:"T-shirts",price:699,tag:"ESSENTIAL",image:"https://images.unsplash.com/photo-1520975958225-5f61d2f6e5b1?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Tailored Everyday Pant",category:"Trousers",price:1799,tag:"SMART CASUAL",image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85"}
];

// Add your shop's WhatsApp number here: country code + number, digits only.
// Example format for India: 91 followed by the 10-digit mobile number.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

let activeCategory = "All";
let cart = [];
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

const money = amount => "₹" + amount.toLocaleString("en-IN");

function renderProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const visible = products.filter(product =>
    (activeCategory === "All" || product.category === activeCategory) &&
    product.name.toLowerCase().includes(search)
  );

  productGrid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
        <button class="add-button" onclick="addToCart(${product.id})">ADD TO BAG +</button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.category}</p></div>
        <span class="product-price">${money(product.price)}</span>
      </div>
    </article>
  `).join("");

  if (!visible.length) productGrid.innerHTML = '<p class="empty-cart">No matching styles found. Try another search.</p>';
}

function addToCart(id) {
  const item = cart.find(product => product.id === id);
  if (item) item.quantity++;
  else cart.push({...products.find(product => product.id === id), quantity:1});
  renderCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(product => product.id !== id);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  const container = document.getElementById("cartItems");

  if (!cart.length) {
    container.innerHTML = '<p class="empty-cart">Your bag is waiting for something good.</p>';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><p>${money(item.price)} each</p>
        <div class="quantity-controls">
          <button onclick="changeQuantity(${item.id},-1)" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id},1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})" aria-label="Remove item">×</button>
    </div>
  `).join("");
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(filter => filter.classList.toggle("active", filter === button));
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchBox").scrollIntoView({behavior:"smooth",block:"center"});
  searchInput.focus();
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
}));

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    alert("Your bag is empty. Add a product first.");
    return;
  }
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("To activate WhatsApp ordering, open script.js and replace WHATSAPP_NUMBER with your shop's WhatsApp number (country code + mobile number).");
    return;
  }
  const lines = cart.map(item => `${item.name} x ${item.quantity} — ${money(item.price * item.quantity)}`);
  const message = `Hello Gurukrupa Menswear! I would like to enquire about this order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(cart.reduce((sum,item) => sum + item.price * item.quantity,0))}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
