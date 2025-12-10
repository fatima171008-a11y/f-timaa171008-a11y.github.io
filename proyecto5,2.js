const imagenContenedor1 = document.getElementById('natabad');
const audioElemento1 = document.getElementById('banana-audio');

imagenContenedor1.addEventListener('mouseenter', reproducirSonido1);
imagenContenedor1.addEventListener('mouseleave', detenerSonido1);

function reproducirSonido1() {
  audioElemento1.currentTime = 0;
  audioElemento1.play();
}

function detenerSonido1() {
  audioElemento1.pause();
}

const imagenContenedor2 = document.getElementById('natapolla');
const audioElemento2 = document.getElementById('banana-audios');

imagenContenedor2.addEventListener('mouseenter', reproducirSonido2);
imagenContenedor2.addEventListener('mouseleave', detenerSonido2);

function reproducirSonido2() {
  audioElemento2.currentTime = 0;
  audioElemento2.play();
}

function detenerSonido2() {
  audioElemento2.pause();
}

const imagenContenedor3 = document.getElementById('natapollo');
const audioElemento3 = document.getElementById('banana-audioss');

imagenContenedor3.addEventListener('mouseenter', reproducirSonido3);
imagenContenedor3.addEventListener('mouseleave', detenerSonido3);

function reproducirSonido3() {
  audioElemento3.currentTime = 0;
  audioElemento3.play();
}

function detenerSonido3() {
  audioElemento3.pause();
}

const imagen = document.getElementById('natapollo');

imagen.addEventListener('dblclick', redirigir1);

function redirigir1() {
  window.location.href = 'proyecto333.html';
}
const imagen1 = document.getElementById('natapolla');

imagen1.addEventListener('dblclick', redirigir2);

function redirigir2() {
  window.location.href = 'proyecto3.html';
}
const imagen2 = document.getElementById('natabad');

imagen2.addEventListener('dblclick', redirigir3);

function redirigir3() {
  window.location.href = 'proyecto33.html';
}