function login() {
    event.preventDefault();

    let correctUsername = "admin@123";
    let correctPassword = "admin123";

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("message");

    if (user === correctUsername && pass === correctPassword) {
        msg.style.color = "green";
        msg.innerText = "Login Successfully";
    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid Username or Password";
    }
}

function togglePassword() {
    let pass = document.getElementById("password");

    if (pass.type === "password") {
        pass.type = "text";
    } else {
        pass.type = "password";
    }
}