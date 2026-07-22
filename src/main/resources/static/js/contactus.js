const API_BASE = "http://localhost:8080/contact";

async function submitContactForm(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        if (typeof showPopup === "function") {
            showPopup("Warning", "Please fill all fields", "warning");
        } else {
            alert("Please fill all fields");
        }
        return;
    }

    const contactData = {
        name: name,
        email: email,
        subject: subject,
        message: message
    };

    console.log("Sending contact data:", contactData);

    try {
        const response = await fetch(API_BASE, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        if (!response.ok) {
            throw new Error("Failed to submit contact form");
        }

        const data = await response.json();
        console.log("Saved contact:", data);

        if (typeof showPopup === "function") {
            showPopup("Success", "Message sent successfully!", "success");
        } else {
            alert("Message sent successfully!");
        }

        document.getElementById("contactForm").reset();

    } catch (error) {
        console.error("Contact form error:", error);

        if (typeof showPopup === "function") {
            showPopup("Error", error.message, "error");
        } else {
            alert("Error: " + error.message);
        }
    }
}