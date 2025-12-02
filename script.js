$(document).ready(function() {
    $("#regForm").submit(function(e) {
        let name = $("#fullname").val();
        let email = $("#email").val();
        let phone = $("#phone").val();
        let course = $("#course").val();

        if (name === "" || email === "" || phone === "" || course === "") {
            alert("All fields are required!");
            e.preventDefault();
        }
    });
});
