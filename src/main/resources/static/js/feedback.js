document.addEventListener("DOMContentLoaded", function () {
    const feedbackForm = document.getElementById("feedbackForm");

    if (feedbackForm) {
        feedbackForm.addEventListener("submit", submitFeedback);
    }
});

async function submitFeedback(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const rating = document.getElementById("rating").value;
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || rating === "" || message === "") {
        // ✅ Updated
        showPopup("Incomplete Form", "Please fill all fields.", "warning");
        return;
    }

    const feedbackData = {
        name: name,
        email: email,
        message: message,
        rating: parseInt(rating)
    };

    try {
        const response = await fetch("http://localhost:8080/api/feedback/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(feedbackData)
        });

        if (!response.ok) {
            throw new Error("Failed to save feedback");
        }

        // ✅ Updated
        showPopup("Thank You!", "Feedback submitted successfully ✅", "success");

        document.getElementById("feedbackForm").reset();

    } catch (error) {
        console.error("Error submitting feedback:", error);

        // ✅ Updated
        showPopup("Error", "Something went wrong while submitting feedback.", "error");
    }
}