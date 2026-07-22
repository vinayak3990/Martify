const API_BASE = "http://localhost:8080";

let allProducts = [];
let currentCategory = "All";

// ----------------------------
// Get current logged in user
// ----------------------------
function getCurrentUser() {
    const user = localStorage.getItem("martifyUser");
    console.log("martifyUser from localStorage:", user);

    try {
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.error("Error parsing martifyUser:", error);
        return null;
    }
}

// ----------------------------
// Fetch all products
// ----------------------------
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}/api/products/all`);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        allProducts = data;
        showProducts(allProducts);

    } catch (error) {
        console.error("Error loading products:", error);

        const container = document.getElementById("productsContainer");
        if (container) {
            container.innerHTML = `
                <p style="text-align:center; font-size:18px; color:red;">
                    Failed to load products
                </p>
            `;
        }
    }
}

// ----------------------------
// Show products in cards
// ----------------------------
function showProducts(products) {
    const container = document.getElementById("productsContainer");

    if (!container) {
        console.error("productsContainer not found in HTML");
        return;
    }

    if (!products || products.length === 0) {
        container.innerHTML = `
            <p style="text-align:center; font-size:18px; color:#666;">
                No products available
            </p>
        `;
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.imgurl}" alt="${product.name}">
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="desc">${product.description}</p>
                <p class="price">₹${product.price}</p>
                <p class="category">${product.category ? product.category : "General"}</p>
                <p class="stock">Stock: ${product.stock}</p>

                <input 
                    type="number" 
                    id="qty-${product.id}" 
                    min="1" 
                    value="1" 
                    class="qty-input"
                >

                <button class="cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button class="wishlist-btn" onclick="addToWishlist(${product.id})">
                    Add to Wishlist
                </button>
            </div>
        </div>
    `).join("");
}

// ----------------------------
// Filter + Search together
// ----------------------------
function handleSearch() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    currentCategory = categoryFilter ? categoryFilter.value : "All";

    let filteredProducts = allProducts;

    if (currentCategory.trim().toLowerCase() !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category &&
            product.category.trim().toLowerCase() === currentCategory.trim().toLowerCase()
        );
    }

    if (keyword !== "") {
        filteredProducts = filteredProducts.filter(product =>
            (product.name && product.name.toLowerCase().includes(keyword)) ||
            (product.description && product.description.toLowerCase().includes(keyword)) ||
            (product.category && product.category.toLowerCase().includes(keyword))
        );
    }

    showProducts(filteredProducts);
}

// ----------------------------
function filterProducts(category) {
    currentCategory = category;
    const categoryFilter = document.getElementById("categoryFilter");

    if (categoryFilter) {
        categoryFilter.value = category;
    }

    handleSearch();
}

// ----------------------------
// Update cart + wishlist badges
// ----------------------------
async function updateCounts() {
    const user = getCurrentUser();

    const cartCountEl = document.getElementById("cartCount");
    const wishlistCountEl = document.getElementById("wishlistCount");

    if (!cartCountEl || !wishlistCountEl) {
        console.error("cartCount or wishlistCount element not found");
        return;
    }

    if (!user || !user.id) {
        cartCountEl.textContent = "0";
        wishlistCountEl.textContent = "0";
        return;
    }

    try {
        const cartRes = await fetch(`${API_BASE}/api/cart/${user.id}`);

        if (cartRes.ok) {
            const cartData = await cartRes.json();

            let totalQty = 0;

            if (cartData && Array.isArray(cartData.items)) {
                cartData.items.forEach(item => {
                    totalQty += Number(item.quantity || 0);
                });
            } else if (Array.isArray(cartData)) {
                cartData.forEach(item => {
                    totalQty += Number(item.quantity || 0);
                });
            }

            cartCountEl.textContent = totalQty.toString();
        } else {
            cartCountEl.textContent = "0";
        }

        const wishRes = await fetch(`${API_BASE}/api/wishlist/${user.id}`);

        if (wishRes.ok) {
            const wishData = await wishRes.json();

            let wishlistCount = 0;

            if (Array.isArray(wishData)) {
                wishlistCount = wishData.length;
            } else if (wishData && Array.isArray(wishData.items)) {
                wishlistCount = wishData.items.length;
            }

            wishlistCountEl.textContent = wishlistCount.toString();
        } else {
            wishlistCountEl.textContent = "0";
        }

    } catch (error) {
        console.error("Error updating counts:", error);
        cartCountEl.textContent = "0";
        wishlistCountEl.textContent = "0";
    }
}

// ----------------------------
// Add product to cart
// ----------------------------
async function addToCart(productId) {
    const user = getCurrentUser();

    if (!user) {
        showPopup("Login Required", "Please login first", "warning", false);
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
        return;
    }

    const qtyInput = document.getElementById(`qty-${productId}`);
    let quantity = 1;

    if (qtyInput) {
        quantity = parseInt(qtyInput.value);

        if (isNaN(quantity) || quantity < 1) {
            showPopup("Invalid Quantity", "Please enter valid quantity", "warning");
            return;
        }
    }

    try {
        const response = await fetch(
            `${API_BASE}/api/cart/add?userId=${user.id}&productId=${productId}&quantity=${quantity}`,
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add product to cart");
        }

        await response.text();

        showPopup("Added", "Product added to cart 🛒", "success");
        updateCounts();

    } catch (error) {
        console.error("Error adding to cart:", error);
        showPopup("Error", "Error adding product to cart", "error");
    }
}

// ----------------------------
// Add product to wishlist
// ----------------------------
async function addToWishlist(productId) {
    const user = getCurrentUser();

    if (!user) {
        showPopup("Login Required", "Please login first", "warning", false);
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE}/api/wishlist/add?userId=${user.id}&productId=${productId}`,
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add product to wishlist");
        }

        showPopup("Wishlist Updated", "Product added to wishlist ❤️", "success");
        updateCounts();

    } catch (error) {
        console.error("Error adding to wishlist:", error);
        showPopup("Error", "Error adding product to wishlist", "error");
    }
}

// ----------------------------
window.onload = function () {
    loadProducts();
    updateCounts();
};