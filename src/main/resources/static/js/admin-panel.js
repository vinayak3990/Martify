const API_BASE = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {
    loadRecentOrders();
    loadDashboardCounts();
});

// -------------------------
// Load Recent Orders
// -------------------------
async function loadRecentOrders() {
    const tbody = document.getElementById("recentOrdersBody");

    if (!tbody) {
        console.error("recentOrdersBody not found in HTML");
        return;
    }

    tbody.innerHTML = `
        <tr>
            <td colspan="4" style="text-align:center;">Loading recent orders...</td>
        </tr>
    `;

    try {
        const response = await fetch(`${API_BASE}/api/orders/all`);

        if (!response.ok) {
            throw new Error(`Failed to fetch orders. Status: ${response.status}`);
        }

        const orders = await response.json();
        console.log("Orders fetched:", orders);

        if (!Array.isArray(orders) || orders.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align:center;">No orders found</td>
                </tr>
            `;
            return;
        }

        // Sort latest orders first
        const sortedOrders = [...orders].sort((a, b) => {
            // first try createdAt if present
            if (a.createdAt && b.createdAt) {
                return new Date(b.createdAt) - new Date(a.createdAt);
            }
            // fallback to id
            return b.id - a.id;
        });

        // Show only latest 10 orders
        const recentOrders = sortedOrders.slice(0, 10);

        tbody.innerHTML = recentOrders.map(order => {
            const statusText = order.status ? order.status.toUpperCase() : "PENDING";
            const statusClass =
                statusText === "COMPLETED" || statusText === "CONFIRMED"
                    ? "completed"
                    : "pending";

            const amount = typeof order.totalAmount === "number"
                ? order.totalAmount.toFixed(2)
                : "0.00";

            return `
                <tr>
                    <td>#ORD${order.id ?? "N/A"}</td>
                    <td>${order.userName || "N/A"}</td>
                    <td>₹${amount}</td>
                    <td>
                        <span class="status ${statusClass}">
                            ${statusText}
                        </span>
                    </td>
                </tr>
            `;
        }).join("");

    } catch (error) {
        console.error("Error loading recent orders:", error);
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center; color:red;">
                    Failed to load orders
                </td>
            </tr>
        `;
    }
}

// -------------------------
// Load Dashboard Counts
// -------------------------
async function loadDashboardCounts() {
    try {
        const [productsRes, usersRes, ordersRes] = await Promise.allSettled([
            fetch(`${API_BASE}/api/products/all`),
            fetch(`${API_BASE}/api/users/all`),
            fetch(`${API_BASE}/api/orders/all`)
        ]);

        let products = [];
        let users = [];
        let orders = [];

        // Products
        if (productsRes.status === "fulfilled" && productsRes.value.ok) {
            products = await productsRes.value.json();
        } else {
            console.warn("Products API failed or not found");
        }

        // Users
        if (usersRes.status === "fulfilled" && usersRes.value.ok) {
            users = await usersRes.value.json();
        } else {
            console.warn("Users API failed or not found");
        }

        // Orders
        if (ordersRes.status === "fulfilled" && ordersRes.value.ok) {
            orders = await ordersRes.value.json();
        } else {
            console.warn("Orders API failed or not found");
        }

        updateCardValue("totalProductsCount", Array.isArray(products) ? products.length : 0);
        updateCardValue("totalUsersCount", Array.isArray(users) ? users.length : 0);
        updateCardValue("totalOrdersCount", Array.isArray(orders) ? orders.length : 0);

        const totalIncome = Array.isArray(orders)
            ? orders
                .filter(order => {
                    const status = order.status?.toUpperCase();
                    return status === "COMPLETED" || status === "CONFIRMED";
                })
                .reduce((sum, order) => sum + (Number(order.totalAmount) || 0), 0)
            : 0;

        updateCardValue("totalIncomeCount", `₹${totalIncome.toFixed(2)}`);

    } catch (error) {
        console.error("Error loading dashboard counts:", error);

        updateCardValue("totalProductsCount", "0");
        updateCardValue("totalUsersCount", "0");
        updateCardValue("totalOrdersCount", "0");
        updateCardValue("totalIncomeCount", "₹0.00");
    }
}

// -------------------------
// Update Card Value
// -------------------------
function updateCardValue(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    } else {
        console.warn(`Element with id '${id}' not found`);
    }
}