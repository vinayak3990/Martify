document.addEventListener("DOMContentLoaded", function () {
    const profileIcon = document.getElementById("profileIcon");
    const profileDropdown = document.getElementById("profileDropdown");
    const updateProfileForm = document.getElementById("updateProfileForm");

    if (profileIcon && profileDropdown) {
        profileIcon.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (profileDropdown.style.display === "block") {
                profileDropdown.style.display = "none";
            } else {
                profileDropdown.style.display = "block";
            }

            const userName = localStorage.getItem("userName") || "Vinayak";
            const userEmail = localStorage.getItem("userEmail") || "vinayak@gmail.com";

            document.getElementById("profileName").textContent = userName;
            document.getElementById("profileEmail").textContent = userEmail;
        });

        window.addEventListener("click", function (e) {
            if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.style.display = "none";
            }
        });
    }

    if (updateProfileForm) {
        updateProfileForm.addEventListener("submit", submitUpdatedProfile);
    }
});

// Open update modal and fill current data
async function updateProfile() {
    try {
        const userEmail = localStorage.getItem("userEmail");

        if (!userEmail) {
            showPopup("Login Required", "No logged-in user found.", "warning");
            return;
        }

        const response = await fetch(`http://localhost:8080/api/users/email/${userEmail}`);

        if (!response.ok) {
            throw new Error("Failed to fetch user details");
        }

        const user = await response.json();

        document.getElementById("updateUserId").value = user.id;
        document.getElementById("updateName").value = user.name;
        document.getElementById("updateEmail").value = user.email;
        document.getElementById("updatePassword").value = user.password;

        document.getElementById("updateProfileModal").style.display = "flex";

    } catch (error) {
        console.error("Error loading user details:", error);
        showPopup("Error", "Failed to load profile details.", "error");
    }
}

// Close update modal
function closeUpdateProfileModal() {
    document.getElementById("updateProfileModal").style.display = "none";
}

// Submit updated profile
async function submitUpdatedProfile(event) {
    event.preventDefault();

    const userId = document.getElementById("updateUserId").value;

    const updatedUser = {
        name: document.getElementById("updateName").value.trim(),
        email: document.getElementById("updateEmail").value.trim(),
        password: document.getElementById("updatePassword").value.trim()
    };

    if (
        updatedUser.name === "" ||
        updatedUser.email === "" ||
        updatedUser.password === ""
    ) {
        showPopup("Incomplete Form", "Please fill all fields.", "warning");
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/users/update/${userId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedUser)
        });

        if (!response.ok) {
            throw new Error("Failed to update profile");
        }

        const savedUser = await response.json();

        localStorage.setItem("userName", savedUser.name);
        localStorage.setItem("userEmail", savedUser.email);

        document.getElementById("profileName").textContent = savedUser.name;
        document.getElementById("profileEmail").textContent = savedUser.email;

        showPopup("Success", "Profile updated successfully!", "success");
        closeUpdateProfileModal();

    } catch (error) {
        console.error("Error updating profile:", error);
        showPopup("Error", "Something went wrong while updating profile.", "error");
    }
}

// Logout
function logoutUser() {
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");

    showPopup("Logged Out", "Logged out successfully!", "success", false);

    setTimeout(() => {
        window.location.href = "landingpage.html";
    }, 1500);
}

// Optional: close modal if user clicks outside
window.addEventListener("click", function (e) {
    const modal = document.getElementById("updateProfileModal");
    if (e.target === modal) {
        closeUpdateProfileModal();
    }
});