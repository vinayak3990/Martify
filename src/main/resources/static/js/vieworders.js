document.addEventListener("DOMContentLoaded", loadOrders);

function loadOrders() {
    fetch("http://localhost:8080/api/orders/all")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch orders");
            }
            return response.json();
        })
        .then(data => {
            const tableBody = document.getElementById("ordersTableBody");
            tableBody.innerHTML = "";

            if (!data || data.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="8" class="no-data">No orders found</td>
                    </tr>
                `;
                return;
            }

            data.forEach(order => {
                const row = document.createElement("tr");

                let itemsHtml = "";
                if (order.items && order.items.length > 0) {
                    itemsHtml = order.items.map(item => {
                        return `<div>${item.productName} x ${item.quantity} - ₹${item.price}</div>`;
                    }).join("");
                } else {
                    itemsHtml = "<div>No items</div>";
                }

                let statusClass = "";
                if (order.status === "PENDING") {
                    statusClass = "status-pending";
                } else if (order.status === "COMPLETED") {
                    statusClass = "status-completed";
                } else if (order.status === "CONFIRMED") {
                    statusClass = "status-confirmed";
                } else if (order.status === "CANCELLED") {
                    statusClass = "status-cancelled";
                }

                let paymentClass = "";
                if (order.paymentMethod === "COD") {
                    paymentClass = "payment-cod";
                } else if (order.paymentMethod === "UPI") {
                    paymentClass = "payment-upi";
                } else {
                    paymentClass = "payment-card";
                }

                row.innerHTML = `
                    <td>${order.id}</td>
                    <td>${order.userName}</td>
                    <td>${order.userEmail}</td>
                    <td class="products-list">${itemsHtml}</td>
                    <td>₹${order.totalAmount}</td>
                    <td><span class="payment-badge ${paymentClass}">${order.paymentMethod}</span></td>
                    <td><span class="status-badge ${statusClass}">${order.status || "-"}</span></td>
                    <td>
                        ${order.paymentMethod === "COD" && order.status === "PENDING"
                            ? `<button class="action-btn confirm-btn" onclick="confirmOrder(${order.id})">Confirm</button>`
                            : `-`}
                    </td>
                `;

                tableBody.appendChild(row);
            });
        })
        .catch(error => {
            console.error("Load orders error:", error);
            const tableBody = document.getElementById("ordersTableBody");
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="no-data">Failed to load orders</td>
                </tr>
            `;
        });
}

function confirmOrder(orderId) {
    fetch(`http://localhost:8080/api/orders/update-status/${orderId}?status=COMPLETED`, {
        method: "PUT"
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to update status");
            }
            return response.json();
        })
        .then(data => {
            // ✅ Updated
            showPopup("Success", "Order status updated successfully!", "success");
            loadOrders();
        })
        .catch(error => {
            console.error("Update status error:", error);

            // ✅ Updated
            showPopup("Error", "Failed to update order status", "error");
        });
}