const API_BASE = "http://localhost:8080";

// ----------------------------
// Get current logged in user
// ----------------------------
function getCurrentUser() {
    const user = localStorage.getItem("martifyUser");
    return user ? JSON.parse(user) : null;
}

// ----------------------------
// Load cart products
// ----------------------------
async function loadCart() {
    const user = getCurrentUser();

    if (!user) {
        showPopup("Login Required", "Please login first", "warning");
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/api/cart/${user.id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch cart");
        }

        const data = await response.json();

        localStorage.setItem("cart", JSON.stringify(data));

        showCartProducts(data);

    } catch (error) {
        console.error("Error loading cart:", error);

        const container = document.getElementById("cartContainer");
        const totalElement = document.getElementById("grandTotal");

        if (container) {
            container.innerHTML = `
                <p style="text-align:center; font-size:18px; color:red;">
                    Failed to load cart
                </p>
            `;
        }

        if (totalElement) {
            totalElement.textContent = "₹0";
        }
    }
}

// ----------------------------
// Show cart products
// ----------------------------
function showCartProducts(products) {
    const container = document.getElementById("cartContainer");
    const totalElement = document.getElementById("grandTotal");

    if (!container || !totalElement) {
        console.error("cartContainer or grandTotal not found");
        return;
    }

    if (!products || products.length === 0) {
        container.innerHTML = `
            <p style="text-align:center; font-size:18px; color:#666;">
                No products in cart 🛒
            </p>
        `;
        totalElement.textContent = "₹0";
        return;
    }

    let grandTotal = 0;

    container.innerHTML = products.map(product => {
        const quantity = Number(product.quantity) || 1;
        const price = Number(product.price) || 0;
        const subtotal = price * quantity;
        grandTotal += subtotal;

        return `
            <div class="cart-card">
                <div class="cart-image">
                    <img src="${product.imgurl || ''}" alt="${product.name || 'Product'}">
                </div>

                <div class="cart-info">
                    <h3>${product.name || 'Product'}</h3>
                    <p class="desc">${product.description || ''}</p>
                    <p class="price">Price: ₹${price}</p>
                    <p class="stock">Stock: ${product.stock ?? ''}</p>
                    <p class="subtotal">Subtotal: ₹${subtotal}</p>

                    <div class="qty-box">
                        <input 
                            type="number" 
                            id="qty-${product.id}" 
                            class="qty-input" 
                            min="1" 
                            value="${quantity}"
                        />
                    </div>

                    <div class="cart-actions">
                        <button class="update-btn" onclick="updateCartQuantity(${product.id})">
                            Update Quantity
                        </button>
                        <button class="remove-btn" onclick="removeFromCart(${product.id})">
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    totalElement.textContent = `₹${grandTotal}`;
}

// ----------------------------
// Update cart quantity
// ----------------------------
async function updateCartQuantity(productId) {
    const user = getCurrentUser();
    const qtyInput = document.getElementById(`qty-${productId}`);

    if (!user || !qtyInput) {
        return;
    }

    const quantity = parseInt(qtyInput.value);

    if (isNaN(quantity) || quantity < 1) {
        showPopup("Invalid Quantity", "Please enter valid quantity", "warning");
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE}/api/cart/update?userId=${user.id}&productId=${productId}&quantity=${quantity}`,
            {
                method: "PUT"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update quantity");
        }

        showPopup("Updated", "Quantity updated", "success");
        await loadCart();

    } catch (error) {
        console.error("Error updating quantity:", error);
        showPopup("Error", "Error updating quantity", "error");
    }
}

// ----------------------------
// Remove from cart
// ----------------------------
async function removeFromCart(productId) {
    const user = getCurrentUser();

    if (!user) {
        showPopup("Login Required", "Please login first", "warning");
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE}/api/cart/remove?userId=${user.id}&productId=${productId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to remove from cart");
        }

        showPopup("Removed", "Product removed from cart", "success");
        await loadCart();

    } catch (error) {
        console.error("Error removing from cart:", error);
        showPopup("Error", "Error removing from cart", "error");
    }
}

// ----------------------------
// Buy now
// ----------------------------
async function buyNow() {
    const user = getCurrentUser();

    if (!user) {
        showPopup("Login Required", "Please login first", "warning");
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/api/cart/${user.id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch cart for billing");
        }

        const cart = await response.json();

        if (!cart || cart.length === 0) {
            showPopup("Cart Empty", "Your cart is empty", "warning");
            return;
        }

        const cartItems = cart.map(product => ({
            id: product.id,
            name: product.name,
            productName: product.name,
            price: Number(product.price) || 0,
            quantity: Number(product.quantity) || 1,
            imgurl: product.imgurl || "",
            description: product.description || "",
            stock: product.stock || 0
        }));

        localStorage.setItem("cartItems", JSON.stringify(cartItems));

        window.location.href = "../pages/billing.html";

    } catch (error) {
        console.error("Error in buyNow:", error);
        showPopup("Error", "Failed to proceed to billing", "error");
    }
}

// ----------------------------
// Load cart when page opens
// ----------------------------
window.onload = function () {
    loadCart();
};