document.addEventListener("DOMContentLoaded", function () {
    const productForm = document.getElementById("productForm");
    const message = document.getElementById("message");

    if (!productForm) {
        console.error("productForm not found");
        return;
    }

    productForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const product = {
            name: document.getElementById("name").value.trim(),
            description: document.getElementById("description").value.trim(),
            price: parseFloat(document.getElementById("price").value),
            stock: parseInt(document.getElementById("stock").value),
            imgurl: document.getElementById("imgurl").value.trim(),
            category: document.getElementById("category").value.trim()
        };

        console.log("Sending product:", product);

        if (
            !product.name ||
            !product.description ||
            isNaN(product.price) ||
            isNaN(product.stock) ||
            !product.imgurl ||
            !product.category
        ) {
            message.textContent = "Please fill all fields properly ❌";
            message.style.color = "red";

            // ✅ Updated
            showPopup("Warning", "Please fill all fields properly ❌", "warning");

            return;
        }

        fetch("http://localhost:8080/api/products/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        })
        .then(async (response) => {
            const text = await response.text();
            console.log("Server response:", text);

            if (!response.ok) {
                throw new Error(text || "Failed to add product");
            }

            try {
                return JSON.parse(text);
            } catch {
                return text;
            }
        })
        .then((data) => {
            console.log("Added product:", data);
            message.textContent = "Product added successfully ✅";
            message.style.color = "green";

            // ✅ Updated
            showPopup("Success", "Product added successfully ✅", "success");

            productForm.reset();
        })
        .catch((error) => {
            console.error("Error adding product:", error);
            message.textContent = "Error adding product ❌";
            message.style.color = "red";

            // ✅ Updated
            showPopup("Error", "Error adding product ❌", "error");
        });
    });
});