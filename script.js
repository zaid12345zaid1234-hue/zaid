document.addEventListener("DOMContentLoaded", function() {

    let form = document.getElementById("contactForm");

    if (form) {

        form.addEventListener("submit", function(event) {

            event.preventDefault();

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let subject = document.getElementById("subject").value.trim();
            let message = document.getElementById("message").value.trim();

            let result = document.getElementById("result");

            if (!name  !email  !subject || !message) {
                result.textContent = "Please fill in all fields.";
                return;
            }

            result.textContent = "Thank you " + name + "! Your message was received.";

            form.reset();

        });

    }

});
