// ===== SPEAKER REQUEST FORM =====
document.addEventListener("DOMContentLoaded", () => {
    const speakerForm = document.getElementById("speakerForm");

    if (speakerForm) {
        speakerForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const submitBtn = speakerForm.querySelector(".submit-btn");
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            const formData = new FormData(speakerForm);
            // Paste your Web3Forms Access Key below:
            formData.append("access_key", "cbaedef4-49d4-43b9-a769-7bcf70f32e0f");
            formData.append("subject", `New Speaker Application: ${formData.get("talkTitle")}`);

            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    alert("Thank you! Your speaker proposal has been sent directly to the ASSA Cape Centre.");
                    speakerForm.reset();
                } else {
                    alert("Something went wrong. Please try again or email us directly.");
                }
            } catch (error) {
                alert("Network error. Please check your connection and try again.");
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});