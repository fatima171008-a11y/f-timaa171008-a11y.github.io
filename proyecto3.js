document.getElementById("formRegistro").addEventListener("submit", function(event) {
    event.preventDefault(); 
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    if (username === username && password === password) {
        alert("Estas registrado en nuestra plataforma, ya puedes iniciar sesion");
        window.location.href = "dayannaproyecto.html";
    } 
});