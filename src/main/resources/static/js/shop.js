let allProducts = [];

window.onload = function () {
    fetchProducts();
};

function fetchProducts() {
    fetch("http://localhost:8080/api/products/all")
        .then(response => response.json())
        .then(data => {
            allProducts = data;
            displayProducts(allProducts);
        })
        .catch(error => {
            console.error("Error fetching products:", error);
            document.getElementById("productContainer").innerHTML = "<p>Failed to load products</p>";
        });
}

function displayProducts(products) {
    const productContainer = document.getElementById("productContainer");
    productContainer.innerHTML = "";

    if (products.length === 0) {
        productContainer.innerHTML = "<p>No products available in this category.</p>";
        return;
    }

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.imgurl}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <h4>₹${product.price}</h4>
            <p>Stock: ${product.stock}</p>
            <p class="category-text">${product.category}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        productContainer.appendChild(card);
    });
}

function filterCategory(category) {
    const filteredProducts = allProducts.filter(product => 
        product.category.trim().toLowerCase() === category.trim().toLowerCase()
    );

    displayProducts(filteredProducts);
}

function addToCart(productId) {
    // ✅ Updated
    showPopup("Cart Action", "Add to cart clicked for product ID: " + productId, "success");
}