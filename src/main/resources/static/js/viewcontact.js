const API_BASE = "http://localhost:8080/contact";

async function loadContacts() {
    const tableBody = document.getElementById("contactTableBody");

    try {
        const response = await fetch(API_BASE);

        if (!response.ok) {
            throw new Error("Failed to load contact messages");
        }

        const contacts = await response.json();
        console.log("Contact Messages:", contacts);

        if (!contacts || contacts.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="no-contact">No contact messages found</td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = "";

        contacts.forEach(contact => {
            tableBody.innerHTML += `
                <tr>
                    <td>${contact.id}</td>
                    <td>${contact.name}</td>
                    <td>${contact.email}</td>
                    <td><span class="subject-badge">${contact.subject}</span></td>
                    <td class="message-cell">${contact.message}</td>
                    <td>${contact.createdAt ? formatDate(contact.createdAt) : "-"}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Error loading contact messages:", error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="no-contact">Failed to load contact messages</td>
            </tr>
        `;

        if (typeof showPopup === "function") {
            showPopup("Error", error.message, "error");
        }
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

window.onload = loadContacts;