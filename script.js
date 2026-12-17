
const foods = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    description: "Cheesy pizza with fresh tomatoes",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 299,
    description: "Classic pizza with delicious toppings",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600"
  },
  {
    id: 3,
    name: "Cheese Burger",
    category: "Burger",
    price: 149,
    description: "Juicy burger with melted cheese",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    id: 4,
    name: "Chicken Burger",
    category: "Burger",
    price: 179,
    description: "Crispy burger with fresh vegetables",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600"
  },
  {
    id: 5,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 220,
    description: "Aromatic biryani with rich spices",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
  },
  {
    id: 6,
    name: "Veg Biryani",
    category: "Biryani",
    price: 160,
    description: "Flavourful vegetable biryani",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600"
  },
  {
    id: 7,
    name: "Chocolate Cake",
    category: "Dessert",
    price: 120,
    description: "Soft and rich chocolate cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
  },
  {
    id: 8,
    name: "Ice Cream",
    category: "Dessert",
    price: 90,
    description: "Creamy and delicious ice cream",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
  },
  {
    id: 9,
    name: "Fresh Juice",
    category: "Drinks",
    price: 70,
    description: "Refreshing fruit juice",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
  },
  {
    id: 10,
    name: "Cold Coffee",
    category: "Drinks",
    price: 100,
    description: "Chilled coffee with a creamy taste",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  }
];

let cart = [];
let favourites = new Set();
let selectedCategory = "All";
let couponApplied = false;

const foodGrid = document.getElementById("foodGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

function money(amount) {
  return "₹" + amount.toFixed(2);
}

function renderFoods() {
  const search = document.getElementById("searchInput").value
    .trim()
    .toLowerCase();

  const filtered = foods.filter(food => {
    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    const matchesSearch =
      food.name.toLowerCase().includes(search) ||
      food.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    foodGrid.innerHTML = '<p class="empty">No food items found.</p>';
    return;
  }

  foodGrid.innerHTML = filtered.map(food => `
    <article class="food-card">
      <img
        class="food-image"
        src="${food.image}"
        alt="${food.name}"
        loading="lazy"
        onerror="this.src='https://placehold.co/600x400?text=Food'"
      >
      <div class="food-info">
        <h3>${food.name}</h3>
        <p>${food.description}</p>
        <div class="food-bottom">
          <span class="price">${money(food.price)}</span>
          <div>
            <button class="fav-btn" data-fav="${food.id}" title="Favourite">
              ${favourites.has(food.id) ? "❤️" : "♡"}
            </button>
            <button class="add-btn" data-add="${food.id}">Add +</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  renderCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function getSubtotal() {
  return cart.reduce((sum, item) => {
    const food = foods.find(food => food.id === item.id);
    return sum + food.price * item.quantity;
  }, 0);
}

function renderCart() {
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  cartCount.textContent = totalQuantity;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty">Your cart is empty. Add some delicious food!</p>';
  } else {
    cartItems.innerHTML = cart.map(item => {
      const food = foods.find(food => food.id === item.id);

      return `
        <div class="cart-item">
          <div>
            <h4>${food.name}</h4>
            <small>${money(food.price)} each</small>
            <br>
            <button class="remove-btn" data-remove="${food.id}">
              Remove
            </button>
          </div>

          <div class="quantity">
            <button data-minus="${food.id}">−</button>
            <strong>${item.quantity}</strong>
            <button data-plus="${food.id}">+</button>
          </div>

          <strong>${money(food.price * item.quantity)}</strong>
        </div>
      `;
    }).join("");
  }

  updateBill();
}

function updateBill() {
  const subtotal = getSubtotal();
  const delivery = subtotal > 0 ? 30 : 0;
  const discount = couponApplied ? subtotal * 0.10 : 0;
  const total = subtotal + delivery - discount;

  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("delivery").textContent = money(delivery);
  document.getElementById("discount").textContent = "-" + money(discount);
  document.getElementById("total").textContent = money(total);

  document.getElementById("checkoutBtn").disabled = cart.length === 0;
}

function showMessage(message) {
  document.getElementById("couponMessage").textContent = message;
}

// Food card buttons: Add to cart and favourites
foodGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favButton = event.target.closest("[data-fav]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (favButton) {
    const id = Number(favButton.dataset.fav);

    if (favourites.has(id)) {
      favourites.delete(id);
    } else {
      favourites.add(id);
    }

    renderFoods();
  }
});

// Cart buttons: increase, decrease and remove
cartItems.addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
  if (remove) removeFromCart(Number(remove.dataset.remove));
});

// Category selection
document.getElementById("categories").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;

  document.querySelectorAll(".category").forEach(category => {
    category.classList.toggle("active", category === button);
  });

  renderFoods();
});

// Search
document.getElementById("searchInput").addEventListener("input", renderFoods);

// Apply coupon
document.getElementById("applyCoupon").addEventListener("click", () => {
  const code = document.getElementById("couponInput").value
    .trim()
    .toUpperCase();

  if (cart.length === 0) {
    showMessage("Add food to your cart first.");
    return;
  }

  if (code === "FOOD10") {
    couponApplied = true;
    showMessage("Coupon applied! 10% discount added.");
  } else {
    couponApplied = false;
    showMessage("Invalid coupon code.");
  }

  updateBill();
});

// Open cart section
document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("cartSection").scrollIntoView({
    behavior: "smooth"
  });
});

// Dark and light mode
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeBtn").textContent =
    isDark ? "☀️" : "🌙";

  localStorage.setItem("foodieTheme", isDark ? "dark" : "light");
});

// Restore theme
if (localStorage.getItem("foodieTheme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeBtn").textContent = "☀️";
}

// Checkout modal
const checkoutModal = document.getElementById("checkoutModal");
const successModal = document.getElementById("successModal");

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  checkoutModal.classList.remove("hidden");
});

document.getElementById("closeModal").addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

// Place order demo
document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) return;

  const name = document.getElementById("customerName").value.trim();

  checkoutModal.classList.add("hidden");
  successModal.classList.remove("hidden");

  document.getElementById("successMessage").textContent =
    `Thank you, ${name}! Your order total is ${document.getElementById("total").textContent}.`;

  cart = [];
  couponApplied = false;
  document.getElementById("couponInput").value = "";
  document.getElementById("checkoutForm").reset();
  showMessage("");
  renderCart();
});

// Continue shopping
document.getElementById("continueBtn").addEventListener("click", () => {
  successModal.classList.add("hidden");
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth"
  });
});

// Initial display
renderFoods();
renderCart();
