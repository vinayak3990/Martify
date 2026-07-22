const USER_BASE_URL = "http://localhost:8080/api/users";

document.addEventListener("DOMContentLoaded", () => {
    loadUsers();
});

async function loadUsers() {
    try {
        const response = await fetch(`${USER_BASE_URL}/all`);

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();
        const tableBody = document.getElementById("userTableBody");

        tableBody.innerHTML = "";

        if (!users || users.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="no-users">No users found</td>
                </tr>
            `;
            return;
        }

        users.forEach(user => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.password}</td>
                <td>${user.userType}</td>
                <td>
                    <button class="edit-btn" onclick="editUser(${user.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button>
                </td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading users:", error);

        // ✅ Updated
        showPopup("Error", "Failed to load users from backend.", "error");
    }
}

async function deleteUser(id) {
    const confirmDelete = confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
        const response = await fetch(`${USER_BASE_URL}/delete/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete user");
        }

        // ✅ Updated
        showPopup("Deleted", "User deleted successfully!", "success");

        loadUsers();

    } catch (error) {
        console.error("Error deleting user:", error);

        // ✅ Updated
        showPopup("Error", "Something went wrong while deleting user.", "error");
    }
}

async function editUser(id) {
    try {
        const response = await fetch(`${USER_BASE_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch user details");
        }

        const user = await response.json();

        const newName = prompt("Enter new name:", user.name);
        if (newName === null) return;

        const newEmail = prompt("Enter new email:", user.email);
        if (newEmail === null) return;

        const newPassword = prompt("Enter new password:", user.password);
        if (newPassword === null) return;

        const newUserType = prompt("Enter new user type (ADMIN / USER):", user.userType);
        if (newUserType === null) return;

        const updatedUser = {
            name: newName,
            email: newEmail,
            password: newPassword,
            userType: newUserType
        };

        const updateResponse = await fetch(`${USER_BASE_URL}/update/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedUser)
        });

        if (!updateResponse.ok) {
            throw new Error("Failed to update user");
        }

        // ✅ Updated
        showPopup("Success", "User updated successfully!", "success");

        loadUsers();

    } catch (error) {
        console.error("Error updating user:", error);

        // ✅ Updated
        showPopup("Error", "Something went wrong while updating user.", "error");
    }
}