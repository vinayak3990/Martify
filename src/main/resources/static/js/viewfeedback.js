const FEEDBACK_BASE_URL = "http://localhost:8080/api/feedback";

document.addEventListener("DOMContentLoaded", () => {
    loadFeedback();
});

async function loadFeedback() {
    try {
        const response = await fetch(`${FEEDBACK_BASE_URL}/all`);

        if (!response.ok) {
            throw new Error("Failed to fetch feedback");
        }

        const feedbackList = await response.json();
        const tableBody = document.getElementById("feedbackTableBody");

        tableBody.innerHTML = "";

        if (!feedbackList || feedbackList.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="no-feedback">No feedback found</td>
                </tr>
            `;
            return;
        }

        feedbackList.forEach(feedback => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${feedback.id}</td>
                <td>${feedback.name}</td>
                <td>${feedback.email}</td>
                <td class="message-cell">${feedback.message}</td>
                <td><span class="rating-badge">${feedback.rating} ⭐</span></td>
                <td>
                    <button class="delete-btn" onclick="deleteFeedback(${feedback.id})">Delete</button>
                </td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading feedback:", error);

        // ✅ Updated
        showPopup("Error", "Failed to load feedback from backend.", "error");
    }
}

async function deleteFeedback(id) {
    const confirmDelete = confirm("Are you sure you want to delete this feedback?");
    if (!confirmDelete) return;

    try {
        const response = await fetch(`${FEEDBACK_BASE_URL}/delete/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete feedback");
        }

        // ✅ Updated
        showPopup("Deleted", "Feedback deleted successfully!", "success");

        loadFeedback();

    } catch (error) {
        console.error("Error deleting feedback:", error);

        // ✅ Updated
        showPopup("Error", "Something went wrong while deleting feedback.", "error");
    }
}