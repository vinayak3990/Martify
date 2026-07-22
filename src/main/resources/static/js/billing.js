document.addEventListener("DOMContentLoaded", function () {
    const userName = localStorage.getItem("userName") || "";
    const userEmail = localStorage.getItem("userEmail") || "";
    const savedAddress = localStorage.getItem("deliveryAddress") || "";

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    if (cartItems.length === 0) {
        cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    }

    if (cartItems.length === 0) {
        const buyNowItem = JSON.parse(localStorage.getItem("buyNowItem"));
        if (buyNowItem) {
            cartItems = [buyNowItem];
        }
    }

    const userNameInput = document.getElementById("userName");
    const userEmailInput = document.getElementById("userEmail");
    const userAddressInput = document.getElementById("userAddress");
    const productList = document.getElementById("productList");
    const totalAmountInput = document.getElementById("totalAmount");
    const billingForm = document.getElementById("billingForm");

    if (userNameInput) userNameInput.value = userName;
    if (userEmailInput) userEmailInput.value = userEmail;
    if (userAddressInput) userAddressInput.value = savedAddress;

    let totalAmount = 0;

    if (productList) {
        productList.innerHTML = "";
    }

    if (cartItems.length === 0) {
        if (productList) {
            productList.innerHTML = `<p>No products found in cart.</p>`;
        }
        if (totalAmountInput) {
            totalAmountInput.value = "₹0";
        }
        return;
    }

    cartItems.forEach(item => {
        const quantity = Number(item.quantity) || 1;
        const price = Number(String(item.price).replace("₹", "").trim()) || 0;
        const itemName = item.name || item.productName || "Product";
        const itemTotal = quantity * price;

        totalAmount += itemTotal;

        if (productList) {
            const row = document.createElement("div");
            row.classList.add("product-row");
            row.innerHTML = `
                <span class="product-name">${itemName} x ${quantity}</span>
                <span class="product-price">₹${itemTotal}</span>
            `;
            productList.appendChild(row);
        }
    });

    if (totalAmountInput) {
        totalAmountInput.value = "₹" + totalAmount;
    }

    billingForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const paymentMethod = document.getElementById("paymentMethod").value;
        const userAddress = document.getElementById("userAddress").value.trim();

        if (!userName || !userEmail) {
            showPopup("Login Required", "User details not found. Please login again.", "warning");
            return;
        }

        if (!userAddress) {
            showPopup("Address Required", "Please enter delivery address.", "warning");
            return;
        }

        if (cartItems.length === 0) {
            showPopup("Cart Empty", "Your cart is empty.", "warning");
            return;
        }

        if (!paymentMethod) {
            showPopup("Payment Required", "Please select payment method", "warning");
            return;
        }

        const orderData = {
            userName: userName,
            userEmail: userEmail,
            totalAmount: totalAmount,
            paymentMethod: paymentMethod,
            status: paymentMethod === "COD" ? "PENDING" : "COMPLETED",
            paymentId: "",
            items: cartItems.map(item => ({
                productName: item.name || item.productName || "Product",
                quantity: Number(item.quantity) || 1,
                price: Number(String(item.price).replace("₹", "").trim()) || 0
            }))
        };

        localStorage.setItem("deliveryAddress", userAddress);

        console.log("Sending Order Data:", orderData);

        if (paymentMethod === "COD") {
            placeOrder(orderData);
        } else if (paymentMethod === "UPI") {
            openRazorpay(orderData);
        }
    });
});

function placeOrder(orderData) {
    fetch("http://localhost:8080/api/orders/place", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to place order");
            }
            return response.json();
        })
        .then(data => {
    console.log("Order placed successfully:", data);

    // save latest order id
    localStorage.setItem("latestOrderId", data.id);

    // ✅ save fake tracking order
    const trackingOrder = {
        orderId: data.id || Math.floor(Math.random() * 100000),
        totalAmount: data.totalAmount || orderData.totalAmount,
        paymentMethod: data.paymentMethod || orderData.paymentMethod,
        placedAt: Date.now(),
        deliveryMinutes: Math.floor(Math.random() * 6) + 10
    };

    const userEmail = localStorage.getItem("userEmail");

localStorage.setItem(`trackingOrder_${userEmail}`, JSON.stringify(trackingOrder));
    // success popup
   // clear cart
localStorage.removeItem("cartItems");
localStorage.removeItem("cart");
localStorage.removeItem("buyNowItem");

// go to bill page
window.location.href = `bill.html?orderId=${data.id}`;
})
        .catch(error => {
            console.error("Order error:", error);

            // ✅ Updated
            showPopup("Error", "Something went wrong while placing order.", "error");
        });
}

async function openRazorpay(orderData) {
    try {
        const response = await fetch(
            `http://localhost:8080/api/payment/create-order?amount=${orderData.totalAmount}`,
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create Razorpay order");
        }

        const razorpayOrder = await response.json();
        console.log("Razorpay Order Response:", razorpayOrder);

        const options = {
            key: razorpayOrder.key,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            name: "Martify",
            description: "Martify Test Payment",
            order_id: razorpayOrder.id,

            handler: function (response) {
                console.log("Razorpay Payment Success:", response);

                orderData.paymentId = response.razorpay_payment_id;
                orderData.status = "COMPLETED";
                orderData.paymentMethod = "UPI";

                placeOrder(orderData);
            },

            prefill: {
                name: orderData.userName,
                email: orderData.userEmail,
                contact: "9999999999"
            },

            theme: {
                color: "#1d7a43"
            },

            modal: {
                ondismiss: function () {
                    // ✅ Updated
                    showPopup("Payment Cancelled", "Payment popup closed.", "warning");
                }
            }
        };

        const rzp = new Razorpay(options);
        rzp.open();

    } catch (error) {
        console.error("Razorpay Error:", error);

        // ✅ Updated
        showPopup("Payment Error", "Failed to start Razorpay payment.", "error");
    }
}
function showTrackPopup() {
    const popup = document.createElement("div");
    popup.innerHTML = `
        <div style="
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.55);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        ">
            <div style="
                background: white;
                padding: 30px;
                border-radius: 20px;
                text-align: center;
                width: 350px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            ">
                <h2 style="color:#065f46; margin-bottom:10px;">Track your order</h2>
                <p style="margin-bottom:20px; color:#4b5563;">
                    Your order has been placed successfully.
                </p>
                <button onclick="window.location.href='orders.html'" style="
                    border:none;
                    background:#10b981;
                    color:white;
                    padding:12px 24px;
                    border-radius:10px;
                    font-weight:700;
                    cursor:pointer;
                ">Track</button>
            </div>
        </div>
    `;
    document.body.appendChild(popup);
}