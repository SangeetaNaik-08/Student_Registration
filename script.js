
$(document).ready(function() {

    $("#registrationForm").submit(function(event) {

        let name = $("input[name='fullname']").val();
        let phone = $("input[name='phone']").val();

        if (name.trim() === "") {
            alert("Please enter your name");
            event.preventDefault();
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number");
            event.preventDefault();
            return;
        }

    });

});
