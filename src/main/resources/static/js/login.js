function showPopup(title, message, icon = "✅") {
    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupMessage").innerText = message;
    document.querySelector(".popup-icon").innerText = icon;

    document.getElementById("customPopup").classList.add("show");
}

function closePopup() {
    document.getElementById("customPopup").classList.remove("show");
}

function login(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(async (response) => {
        if (!response.ok) {
            throw new Error("Server responded with status " + response.status);
        }

        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
            return await response.json();
        } else {
            return await response.text();
        }
    })
    .then((data) => {

        if (typeof data === "object" && data !== null && data.id) {

            localStorage.setItem("martifyUser", JSON.stringify(data));
            localStorage.setItem("userId", data.id);
            localStorage.setItem("userName", data.name || "");
            localStorage.setItem("userEmail", data.email || "");
            localStorage.setItem("userPhoto", data.profileImage || "");

            const role = (data.role || data.userType || "").toLowerCase();

            if (role === "admin") {
                showPopup("Welcome Admin 🔥", "Login successful", "✅");
                setTimeout(() => {
                    window.location.href = "../pages/admin-panel.html";
                }, 1500);
            } else {
                showPopup("Welcome User 👤", "Login successful", "✅");
                setTimeout(() => {
                    window.location.href = "../home.html";
                }, 1500);
            }
        }

        else if (typeof data === "string") {

            const role = data.trim().toUpperCase();

            localStorage.setItem("userEmail", email);
            localStorage.setItem("userName", email.split("@")[0]);
            localStorage.setItem("userPhoto", "");

            if (role === "ADMIN") {
                showPopup("Welcome Admin 🔥", "Login successful", "✅");
                setTimeout(() => {
                    window.location.href = "../pages/admin-panel.html";
                }, 1500);
            } else if (role === "USER") {
                showPopup("Welcome User 👤", "Login successful", "✅");
                setTimeout(() => {
                    window.location.href = "../home.html";
                }, 1500);
            } else {
                showPopup("Login Failed ❌", "Invalid email or password", "⚠️");
            }
        }

        else {
            showPopup("Login Failed ❌", "Invalid email or password", "⚠️");
        }
    })
    .catch((error) => {
        console.error("Login error:", error);
        showPopup("Server Error ❌", "Error connecting to server", "⚠️");
    });
}