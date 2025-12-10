document.addEventListener("DOMContentLoaded", function() {
    const btnIniciosesion = document.getElementById("btnIniciosesion");
    const btnRegistro = document.getElementById("btnRegistro");
    const formIniciosesion = document.getElementById("formIniciosesion");
    const formRegistro = document.getElementById("formRegistro");

    
    formIniciosesion.style.display = "block";
    formRegistro.style.display = "none";

    
    btnIniciosesion.addEventListener("click", function() {
        formIniciosesion.style.display = "block";
        formRegistro.style.display = "none";
    });

    btnRegistro.addEventListener("click", function() {
        formIniciosesion.style.display = "none";
        formRegistro.style.display = "block";
    });
  });