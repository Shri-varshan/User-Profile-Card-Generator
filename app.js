const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("nameInput");
const bioInput = document.getElementById("bioInput");
const imageInput = document.getElementById("imageInput");
const statusMessage = document.getElementById("statusMessage");
const profilePreview = document.getElementById("profilePreview");

profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusMessage.textContent = "Generating profile...";

    const payload = {
        name: nameInput.value,
        bio: bioInput.value,
        imageUrl: imageInput.value,
    };

    try {
        const response = await fetch("/api/profile", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (!response.ok) {
            statusMessage.textContent = result.error || "Unable to generate profile.";
            return;
        }

        statusMessage.textContent = "Profile generated successfully.";
        profilePreview.innerHTML = result.cardHtml;
    } catch (error) {
        statusMessage.textContent = "Network error. Please try again.";
    }
});
