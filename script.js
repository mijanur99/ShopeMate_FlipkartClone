// script.js



// --- Slider Banner Logic ---
let currentSlide = 0;

const slides = document.getElementsByClassName("slide");//html collection ,An HTMLCollection is array-like (you can access items by index and use .length), but it does not have all array methods like .forEach, .map, etc.
//If you need a real array, you can convert it using Array.from(slides) or [...slides].
// const slides = Array.from(document.getElementsByClassName("slide"));// Convert HTMLCollection to Array , here we can use array of html collection.
if (slides.length > 0) {
  setInterval(() => {
    slides[currentSlide].style.display = "none";
    currentSlide = (currentSlide + 1) % slides.length;//Increments currentSlide by 1.The % slides.length part ensures that after the last slide, it loops back to the first slide (index 0).
    slides[currentSlide].style.display = "block";
  }, 3000); // Change every 3 seconds
}






let products = [
  { id: 1, name: "T-Shirt", category: "clothing", price: 299, image: "assets/product_img/a.jpg" },
  { id: 2, name: "Smartphone", category: "electronics", price: 12999, image: "assets/product_img/b.jpg" },
  { id: 3, name: "Book", category: "books", price: 199, image: "assets/product_img/c.jpg" }
];

let cart = [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = null;

window.onload = () => {
  renderProducts(products);
  updateCartUI();
  renderAdminList();
};

function renderProducts(productList) {
  const container = document.querySelector(".product-grid");
  container.innerHTML = "";
  productList.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}





function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCartUI();
}





function updateCartUI() {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const countEl = document.getElementById("cart-count");

  list.innerHTML = "";
  let total = 0;
  cart.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} - ₹${p.price}`;
    list.appendChild(li);
    total += p.price;
  });

  totalEl.textContent = total;
  countEl.textContent = cart.length;
}

function toggleCart() {
  document.getElementById("cartModal").classList.toggle("show");
}

function toggleLogin() {
  document.getElementById("loginModal").classList.toggle("show");
}

function toggleRegister() {
  document.getElementById("registerModal").classList.toggle("show");
}

function login(e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    currentUser = user;
    alert(`Welcome back, ${user.name}`);
    toggleLogin();
  } else {
    alert("Invalid credentials");
  }
}

function register(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value;
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;
  if (users.find(u => u.email === email)) return alert("User already exists");
  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful");
  toggleRegister();
}

function checkout() {
  if (!cart.length) return alert("Cart is empty");
  alert("Order placed successfully!");
  cart = [];
  updateCartUI();
  toggleCart();
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  const filtered = category === "all" ? products : products.filter(p => p.category === category);
  renderProducts(filtered);
}

function searchProducts() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
}

function filterByPrice(value) {
  const filtered = products.filter(p => p.price <= value);
  renderProducts(filtered);
}

function addProduct(e) {
  e.preventDefault();
  const name = document.getElementById("prod-name").value;
  const category = document.getElementById("prod-category").value;
  const price = parseFloat(document.getElementById("prod-price").value);
  const image = document.getElementById("prod-img").value || "https://via.placeholder.com/200x150";

  const newProduct = { id: Date.now(), name, category, price, image };
  products.push(newProduct);
  renderProducts(products);
  renderAdminList();
  e.target.reset();
}

function renderAdminList() {
  const list = document.getElementById("admin-product-list");
  list.innerHTML = "";
  products.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} (₹${p.price}) - ${p.category}`;
    list.appendChild(li);
  });
}











// Example admin user
// let users = JSON.parse(localStorage.getItem("users")) || [
//   { name: "Admin", email: "admin@example.com", password: "admin123", isAdmin: true }
// ];




// function showAdminPanelIfAdmin() {
//   const adminPanel = document.getElementById("admin");
//   if (currentUser && currentUser.isAdmin) {
//     adminPanel.style.display = "block";
//   } else {
//     adminPanel.style.display = "none";
//   }
// }

// Call this after login and on page load
// window.onload = () => {
//   renderProducts(products);
//   updateCartUI();
//   renderAdminList();
//   showAdminPanelIfAdmin();
// };

// function login(e) {
//   e.preventDefault();
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;
//   const user = users.find(u => u.email === email && u.password === password);
//   if (user) {
//     currentUser = user;
//     alert(`Welcome back, ${user.name}`);
//     toggleLogin();
//     showAdminPanelIfAdmin(); // <-- Add this line
//   } else {
//     alert("Invalid credentials");
//   }
// }