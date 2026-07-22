function showPopup(title, message, icon = "✅") {
    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupMessage").innerText = message;
    document.querySelector(".popup-icon").innerText = icon;

    document.getElementById("customPopup").classList.add("show");
}

function closePopup() {
    document.getElementById("customPopup").classList.remove("show");
}

function registerUser(event) {
    event.preventDefault();

    let inputs = document.querySelectorAll("form input");

    let name = inputs[0].value.trim();
    let email = inputs[1].value.trim();
    let password = inputs[2].value.trim();
    let confirmPassword = inputs[3].value.trim();

    if (password !== confirmPassword) {
        showPopup("Password Error ❌", "Password and confirm password do not match", "⚠️");
        return;
    }

    const userData = {
        name: name,
        email: email,
        password: password,
        userType: "user"
    };

    fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    })
    .then(async (response) => {
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText);
        }
        return response.json();
    })
    .then((data) => {
        showPopup("Account Created 🎉", "Registration successful", "✅");

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    })
    .catch((error) => {
        console.error("Register error:", error);
        showPopup("Registration Failed ❌", "Registration failed: " + error.message, "⚠️");
    });
}