
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    let valid = true;

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    document.getElementById("successMessage").textContent = "";

    if (name.length < 3) {
        document.getElementById("nameError").textContent =
            "Please enter at least 3 characters.";
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";
        valid = false;
    }

    if (subject.length < 3) {
        document.getElementById("subjectError").textContent =
            "Please enter a valid subject.";
        valid = false;
    }

    if (message.length < 10) {
        document.getElementById("messageError").textContent =
            "Message must contain at least 10 characters.";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMessage").textContent =
            "Your message has been submitted successfully!";

        form.reset();
    }
});
