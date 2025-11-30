// JavaScript code to handle the contact form submission and validation

document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contact-form");
    const submitButton = document.getElementById("submit-button");
    
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Prevent the default form submission

        // Validate form fields
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;
        const service = document.getElementById("service").value;
        const consent = document.getElementById("consent").checked;

        if (name === "" || email === "" || message === "" || service === "") {
            alert("Lütfen tüm alanları doldurun.");
            return;
        }

        if (!consent) {
            alert("KVKK onayını kabul etmelisiniz.");
            return;
        }

        // If validation passes, send the form data
        const formData = new FormData(form);
        
        fetch("https://formspree.io/f/YOUR_FORM_ID", {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        })
        .then(response => {
            if (response.ok) {
                alert("Mesajınız başarıyla gönderildi!");
                form.reset(); // Reset the form
            } else {
                alert("Bir hata oluştu, lütfen tekrar deneyin.");
            }
        })
        .catch(error => {
            alert("Bir hata oluştu, lütfen tekrar deneyin.");
        });
    });
});