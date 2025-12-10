document.getElementById("formIniciosesion").addEventListener("submit", function(event) {
    event.preventDefault();  
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    if (username === "Dayanna" && password === "1234") {
        alert("Inicio de sesión exitoso");
        window.location.href = "proyectow1.html";
    } else {
        alert("Nombre de usuario o contraseña incorrectos");
    }
});