const API_BASE = "http://localhost:8080";

function getOrderId() {
    const params = new URLSearchParams(window.location.search);
    let orderId = params.get("orderId");

    if (!orderId) {
        orderId = localStorage.getItem("latestOrderId");
    }

    return orderId;
}

function formatDate(dateString) {
    if (!dateString) return "N/A";

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return dateString;
    }

    return date.toLocaleString();
}

function formatCurrency(amount) {
    return `₹${Number(amount || 0).toFixed(2)}`;
}

async function loadBill() {
    const orderId = getOrderId();
    const tableBody = document.getElementById("billTableBody");
    const savedAddress = localStorage.getItem("deliveryAddress") || "Not Available";

    console.log("Order ID:", orderId);

    if (!tableBody) {
        console.error("billTableBody not found in HTML");
        return;
    }

    if (!orderId) {
        tableBody.innerHTML = `<tr><td colspan="5">Order ID not found</td></tr>`;
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/api/orders/${orderId}`);
        console.log("Fetch status:", response.status);

        if (!response.ok) {
            throw new Error("Failed to load order");
        }

        const order = await response.json();
        console.log("Fetched order:", order);

        document.getElementById("orderId").textContent = order.id || "-";
        document.getElementById("userName").textContent = order.userName || "-";
        document.getElementById("userEmail").textContent = order.userEmail || "-";
        document.getElementById("userAddress").textContent = savedAddress;
        document.getElementById("paymentMethod").textContent = order.paymentMethod || "-";
        document.getElementById("paymentId").textContent = order.paymentId ? order.paymentId : "Not Available";
        document.getElementById("invoiceDate").textContent = formatDate(order.createdAt);

        const statusElement = document.getElementById("paymentStatus");
        const statusText = order.status || "-";
        statusElement.textContent = statusText;
        statusElement.classList.remove("status-completed", "status-pending");

        if (statusText.toUpperCase() === "COMPLETED") {
            statusElement.classList.add("status-completed");
        } else {
            statusElement.classList.add("status-pending");
        }

        tableBody.innerHTML = "";

        let totalItems = 0;

        if (order.items && order.items.length > 0) {
            order.items.forEach((item, index) => {
                const quantity = Number(item.quantity || 0);
                const price = Number(item.price || 0);
                const subtotal = quantity * price;

                totalItems += quantity;

                const row = `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${item.productName || "Product"}</td>
                        <td>${quantity}</td>
                        <td>${formatCurrency(price)}</td>
                        <td>${formatCurrency(subtotal)}</td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
        } else {
            tableBody.innerHTML = `<tr><td colspan="5">No items found in this order</td></tr>`;
        }

        document.getElementById("totalItems").textContent = totalItems;
        document.getElementById("grandTotal").textContent = formatCurrency(order.totalAmount);

    } catch (error) {
        console.error("Error loading bill:", error);
        tableBody.innerHTML = `<tr><td colspan="5">Failed to load invoice</td></tr>`;
    }
}

window.onload = loadBill;