// ===== SPEAKER REQUEST & MEMBERSHIP APPLICATION FORMS =====
document.addEventListener("DOMContentLoaded", () => {
    const WEB3FORMS_KEY = "cbaedef4-49d4-43b9-a769-7bcf70f32e0f";

    // 1. Speaker Request Form
    const speakerForm = document.getElementById("speakerForm");
    if (speakerForm) {
        speakerForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const submitBtn = speakerForm.querySelector(".submit-btn");
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            const formData = new FormData(speakerForm);
            formData.append("access_key", WEB3FORMS_KEY);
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

    // 2. Membership Application Form
    const membershipForm = document.getElementById("membershipForm");
    if (membershipForm) {
        membershipForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById("joinSubmitBtn");
            const statusEl = document.getElementById("joinFormStatus");
            const originalText = submitBtn.textContent;

            submitBtn.textContent = "Submitting Application...";
            submitBtn.disabled = true;
            statusEl.textContent = "";

            const rawData = new FormData(membershipForm);
            const cleanData = new FormData();

            const applicantName = `${rawData.get("fullname") || ""} ${rawData.get("main_surname") || ""}`.trim() || "New Applicant";
            const applicantEmail = rawData.get("main_email") || "";

            cleanData.append("access_key", WEB3FORMS_KEY);
            cleanData.append("subject", `New ASSA Cape Centre Membership Application: ${applicantName}`);
            cleanData.append("from_name", applicantName);
            if (applicantEmail) {
                cleanData.append("replyto", applicantEmail);
            }

            // Only include filled text fields and ticked checkboxes so the email is clean and readable
            for (const [key, value] of rawData.entries()) {
                if (typeof value === "string" && value.trim() !== "") {
                    cleanData.append(key, value.trim());
                }
            }

            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: cleanData
                });

                const result = await response.json();

                if (result.success) {
                    statusEl.style.color = "#5effa8";
                    statusEl.textContent = "Application submitted to capecentre@gmail.com! Please remember to email your EFT proof of payment to capecentre@gmail.com.";
                    membershipForm.reset();
                } else {
                    statusEl.style.color = "#ff7a93";
                    statusEl.textContent = "Submission failed. Please try again or email your filled PDF directly to capecentre@gmail.com.";
                }
            } catch (error) {
                statusEl.style.color = "#ff7a93";
                statusEl.textContent = "Network error. Please check your connection or email your filled PDF directly to capecentre@gmail.com.";
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});