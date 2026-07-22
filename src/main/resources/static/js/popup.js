function createPopupIfNotExists() {
    if (document.getElementById("customPopup")) return;

    const popupHTML = `
        <div id="customPopup" class="custom-popup">
            <div class="popup-box popup-success" id="popupBox">
                <div class="popup-shimmer"></div>
                <div class="glow-orb"></div>
                <div class="popup-icon" id="popupIcon">✔</div>
                <h3 id="popupTitle">Success</h3>
                <p id="popupMessage">Your action was completed.</p>
                <button type="button" onclick="closePopup()">OK</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", popupHTML);
}

function showPopup(title, message, type = "success", autoClose = true) {
    createPopupIfNotExists();

    const popup = document.getElementById("customPopup");
    const popupBox = document.getElementById("popupBox");
    const popupTitle = document.getElementById("popupTitle");
    const popupMessage = document.getElementById("popupMessage");
    const popupIcon = document.getElementById("popupIcon");

    if (!popup || !popupBox || !popupTitle || !popupMessage || !popupIcon) {
        console.error("Popup elements not found");
        return;
    }

    popupTitle.textContent = title;
    popupMessage.textContent = message;

    popupBox.classList.remove("popup-success", "popup-error", "popup-warning");

    if (type === "success") {
        popupBox.classList.add("popup-success");
        popupIcon.textContent = "✔";
    } else if (type === "error") {
        popupBox.classList.add("popup-error");
        popupIcon.textContent = "✖";
    } else {
        popupBox.classList.add("popup-warning");
        popupIcon.textContent = "!";
    }

    popup.classList.add("show");

    if (autoClose) {
        clearTimeout(window.popupTimer);
        window.popupTimer = setTimeout(() => {
            closePopup();
        }, 2200);
    }
}

function closePopup() {
    const popup = document.getElementById("customPopup");
    if (popup) {
        popup.classList.remove("show");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    createPopupIfNotExists();
    console.log("popup.js loaded");
});