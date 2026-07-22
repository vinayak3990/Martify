const BASE_URL = "http://localhost:8080/api/products";

// Load products when page opens
document.addEventListener("DOMContentLoaded", () => {
    loadProducts();

    const editForm = document.getElementById("editProductForm");
    if (editForm) {
        editForm.addEventListener("submit", updateProduct);
    }
});

// Fetch and display all products
async function loadProducts() {
    try {
        const response = await fetch(`${BASE_URL}/all`);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products = await response.json();
        const tableBody = document.getElementById("productTableBody");

        tableBody.innerHTML = "";

        if (!products || products.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align:center; padding:20px; font-weight:bold;">
                        No products available
                    </td>
                </tr>
            `;
            return;
        }

        products.forEach(product => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>
                    <img src="${product.imgurl}" 
                         alt="${product.name}" 
                         width="60" 
                         height="60" 
                         style="object-fit: cover; border-radius: 8px; border: 1px solid #ddd;">
                </td>
                <td>${product.name}</td>
                <td>${product.description}</td>
                <td>₹${product.price}</td>
                <td>${product.stock}</td>
                <td>${product.category}</td>
                <td>
                    <button class="edit-btn" onclick="openEditModal(${product.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
                </td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading products:", error);

        // ✅ Updated
        showPopup("Error", "Failed to load products from backend.", "error");
    }
}

// Open edit modal and fill form with existing product data
async function openEditModal(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch product details");
        }

        const product = await response.json();

        document.getElementById("editId").value = product.id;
        document.getElementById("editName").value = product.name;
        document.getElementById("editDescription").value = product.description;
        document.getElementById("editPrice").value = product.price;
        document.getElementById("editImgurl").value = product.imgurl;
        document.getElementById("editStock").value = product.stock;
        document.getElementById("editCategory").value = product.category;

        document.getElementById("editModal").style.display = "flex";

    } catch (error) {
        console.error("Error fetching product details:", error);

        // ✅ Updated
        showPopup("Error", "Failed to load product details.", "error");
    }
}

// Close modal
function closeModal() {
    document.getElementById("editModal").style.display = "none";
}

// Update product from modal form
async function updateProduct(event) {
    event.preventDefault();

    const id = document.getElementById("editId").value;

    const updatedProduct = {
        name: document.getElementById("editName").value.trim(),
        description: document.getElementById("editDescription").value.trim(),
        price: parseFloat(document.getElementById("editPrice").value),
        imgurl: document.getElementById("editImgurl").value.trim(),
        stock: parseInt(document.getElementById("editStock").value),
        category: document.getElementById("editCategory").value.trim()
    };

    if (
        updatedProduct.name === "" ||
        updatedProduct.description === "" ||
        updatedProduct.imgurl === "" ||
        updatedProduct.category === "" ||
        isNaN(updatedProduct.price) ||
        isNaN(updatedProduct.stock)
    ) {
        // ✅ Updated
        showPopup("Warning", "Please fill all fields correctly.", "warning");
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/update/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedProduct)
        });

        if (!response.ok) {
            throw new Error("Failed to update product");
        }

        // ✅ Updated
        showPopup("Success", "Product updated successfully!", "success");

        closeModal();
        loadProducts();

    } catch (error) {
        console.error("Error updating product:", error);

        // ✅ Updated
        showPopup("Error", "Something went wrong while updating product.", "error");
    }
}

// Delete product
async function deleteProduct(id) {
    const confirmDelete = confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
        const response = await fetch(`${BASE_URL}/delete/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete product");
        }

        // ✅ Updated
        showPopup("Deleted", "Product deleted successfully!", "success");

        loadProducts();

    } catch (error) {
        console.error("Error deleting product:", error);

        // ✅ Updated
        showPopup("Error", "Something went wrong while deleting product.", "error");
    }
}

// Close modal when clicking outside it
window.onclick = function (event) {
    const modal = document.getElementById("editModal");
    if (event.target === modal) {
        closeModal();
    }
};