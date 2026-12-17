
const products = [
    {
        id: 1,
        name: "Classic White Shirt",
        category: "Fashion",
        price: 799,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 3,
        name: "Luxury Face Cream",
        category: "Beauty",
        price: 599,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
    },
    {
        id: 4,
        name: "Modern Table Lamp",
        category: "Home",
        price: 999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        id: 5,
        name: "Casual Sneakers",
        category: "Fashion",
        price: 1299,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 6,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 7,
        name: "Beauty Skincare Set",
        category: "Beauty",
        price: 899,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600"
    },
    {
        id: 8,
        name: "Decorative Chair",
        category: "Home",
        price: 1899,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600"
    }
];

let cart = JSON.parse(localStorage.getItem("shopCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("shopWishlist")) || [];
let currentProducts = [...products];

function saveData() {
    localStorage.setItem("shopCart", JSON.stringify(cart));
    localStorage.setItem("shopWishlist", JSON.stringify(wishlist));
}

function renderProducts(list) {
    const grid = document.getElementById("productGrid");

    if (list.length === 0) {
        grid.innerHTML = `<p class="empty-message">No products found.</p>`;
        return;
    }

    grid.innerHTML = list.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     onerror="this.src='https://placehold.co/400x400?text=Product'">

                <button class="wishlist-btn"
                    onclick="toggleWishlist(${product.id})">
                    ${wishlist.includes(product.id) ? "♥" : "♡"}
                </button>
            </div>

            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="rating">★ ${product.rating} / 5</p>
                <p class="price">₹${product.price.toLocaleString("en-IN")}</p>

                <button class="add-btn"
                    onclick="addToCart(${product.id})">
                    ADD TO CART +
                </button>
            </div>
        </div>
    `).join("");
}

function filterCategory(category) {
    currentProducts = category === "All"
        ? [...products]
        : products.filter(p => p.category === category);

    document.getElementById("productHeading").textContent =
        category === "All" ? "Featured Products" : category + " Products";

    renderProducts(currentProducts);
}

function searchProducts() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    currentProducts = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
    );

    document.getElementById("productHeading").textContent =
        search ? "Search Results" : "Featured Products";

    renderProducts(currentProducts);
}

document.getElementById("searchInput")
    .addEventListener("input", searchProducts);

function sortProducts() {
    const sort = document.getElementById("sortSelect").value;
    let sorted = [...currentProducts];

    if (sort === "low") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        sorted.sort((a, b) => b.price - a.price);
    }

    renderProducts(sorted);
}

function addToCart(id) {
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    saveData();
    updateCounts();
    alert("Product added to cart!");
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveData();
    updateCounts();
    showCart();
}

function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveData();
    updateCounts();
    showCart();
}

function showCart() {
    closePanels();

    document.getElementById("cartPanel").classList.add("active");
    document.getElementById("cartOverlay").classList.add("active");

    const container = document.getElementById("cartItems");

    if (cart.length === 0) {
        container.innerHTML = `<p class="empty-message">Your cart is empty.</p>`;
    } else {
        container.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="cart-details">
                        <h4>${product.name}</h4>
                        <p>₹${product.price.toLocaleString("en-IN")}</p>

                        <div class="quantity">
                            <button onclick="changeQuantity(${item.id}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeQuantity(${item.id}, 1)">+</button>
                        </div>

                        <button class="remove-btn"
                            onclick="removeFromCart(${item.id})">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    updateTotal();
}

function updateTotal() {
    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);

    document.getElementById("cartTotal").textContent =
        total.toLocaleString("en-IN");

    document.getElementById("checkoutTotal").textContent =
        total.toLocaleString("en-IN");
}

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveData();
    updateCounts();
    renderProducts(currentProducts);
}

function showWishlist() {
    closePanels();

    document.getElementById("wishlistPanel").classList.add("active");
    document.getElementById("cartOverlay").classList.add("active");

    const container = document.getElementById("wishlistItems");

    if (wishlist.length === 0) {
        container.innerHTML = `<p class="empty-message">Your wishlist is empty.</p>`;
        return;
    }

    container.innerHTML = wishlist.map(id => {
        const product = products.find(p => p.id === id);

        return `
            <div class="wish-item">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h4>${product.name}</h4>
                    <p>₹${product.price.toLocaleString("en-IN")}</p>
                    <button class="remove-btn"
                        onclick="toggleWishlist(${id}); showWishlist();">
                        Remove
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function updateCounts() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cartCount").textContent = count;
    document.getElementById("wishCount").textContent = wishlist.length;
}

function closePanels() {
    document.getElementById("cartPanel").classList.remove("active");
    document.getElementById("wishlistPanel").classList.remove("active");
    document.getElementById("cartOverlay").classList.remove("active");
}

function scrollToProducts() {
    document.getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    closePanels();
    document.getElementById("checkoutModal").classList.add("active");
    updateTotal();
}

function closeCheckout() {
    document.getElementById("checkoutModal").classList.remove("active");
}

document.getElementById("checkoutForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("customerName").value;
        const total = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + product.price * item.quantity;
        }, 0);

        alert(
            "Thank you, " + name +
            "!\nYour demo order has been placed." +
            "\nOrder Total: ₹" + total
        );

        cart = [];
        saveData();
        updateCounts();
        closeCheckout();
        this.reset();
        showCart();
    });

function subscribe() {
    const email = document.getElementById("emailInput").value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    document.getElementById("subscribeMessage").textContent =
        "Thank you for subscribing!";

    document.getElementById("emailInput").value = "";
}

// INITIALIZE WEBSITE
renderProducts(products);
updateCounts();
updateTotal();
