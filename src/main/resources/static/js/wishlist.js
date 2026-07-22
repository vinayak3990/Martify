const API_BASE = "http://localhost:8080";

// ----------------------------
// Get current logged in user
// ----------------------------
function getCurrentUser() {
    const user = localStorage.getItem("martifyUser");
    return user ? JSON.parse(user) : null;
}

// ----------------------------
// Load wishlist products
// ----------------------------
async function loadWishlist() {
    const user = getCurrentUser();

    if (!user) {
        showPopup("Login Required", "Please login first", "warning", false);
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/api/wishlist/${user.id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch wishlist");
        }

        const data = await response.json();
        showWishlistProducts(data);

    } catch (error) {
        console.error("Error loading wishlist:", error);

        const container = document.getElementById("wishlistContainer");
        if (container) {
            container.innerHTML = `
                <p style="text-align:center; font-size:18px; color:red;">
                    Failed to load wishlist
                </p>
            `;
        }
    }
}

// ----------------------------
// Show wishlist products
// ----------------------------
function showWishlistProducts(products) {
    const container = document.getElementById("wishlistContainer");

    if (!container) {
        console.error("wishlistContainer not found in HTML");
        return;
    }

    if (!products || products.length === 0) {
        container.innerHTML = `
            <p style="text-align:center; font-size:18px; color:#666;">
                No products in wishlist ❤️
            </p>
        `;
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="wishlist-card">
            <div class="wishlist-image">
                <img src="${product.imgurl}" alt="${product.name}">
            </div>

            <div class="wishlist-info">
                <h3>${product.name}</h3>
                <p class="desc">${product.description}</p>
                <p class="price">₹${product.price}</p>
                <p class="category">${product.category ? product.category : "General"}</p>
                <p class="stock">Stock: ${product.stock}</p>

                <div class="wishlist-actions">
                    <button class="cart-btn" onclick="addWishlistToCart(${product.id})">
                        Add to Cart
                    </button>

                    <button class="remove-btn" onclick="removeFromWishlist(${product.id})">
                        Remove
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// ----------------------------
// Add wishlist product to cart
// ----------------------------
async function addWishlistToCart(productId) {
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
            `${API_BASE}/api/cart/add?userId=${user.id}&productId=${productId}&quantity=1`,
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add to cart");
        }

        showPopup("Added", "Product added to cart 🛒", "success");
    } catch (error) {
        console.error("Error adding to cart:", error);
        showPopup("Error", "Error adding to cart", "error");
    }
}

// ----------------------------
// Remove from wishlist
// ----------------------------
async function removeFromWishlist(productId) {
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
            `${API_BASE}/api/wishlist/remove?userId=${user.id}&productId=${productId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to remove from wishlist");
        }

        const result = await response.text();
        console.log(result);

        showPopup("Removed", "Removed from wishlist", "success");
        loadWishlist();
    } catch (error) {
        console.error("Error removing from wishlist:", error);
        showPopup("Error", "Error removing product from wishlist", "error");
    }
}

// ----------------------------
// Load wishlist when page opens
// ----------------------------
window.onload = function () {
    loadWishlist();
};