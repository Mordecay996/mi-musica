//-- proceso de reproduccion

const audio = document.getElementById("audio");
const btnPlay = document.getElementById("btnPlay");

btnPlay.addEventListener("click", function () {
  if (audio.paused) {
    audio.play();
    btnPlay.textContent = "⏸";
  } else {
    audio.pause();
    btnPlay.textContent = "▶";
  }
});

//--cambia el icono  cuando termina la cancion
audio.addEventListener("ended", function () {
  cambiar(1);
});

document.getElementById("btnAnterior").addEventListener("click", function () {
  cambiar(-1);
});

document.getElementById("btnSiguiente").addEventListener("click", function () {
  cambiar(1);
});

const canciones = [
  { titulo: "Canción 1", genero: "Pop", archivo: "musica/cancion1.mp3", portada: "img/portada1.jpg" },
  { titulo: "Canción 2", genero: "Rock", archivo: "musica/cancion2.mp3", portada: "img/portada2.jpg" },
  { titulo: "Canción 3", genero: "Pop", archivo: "musica/cancion3.mp3", portada: "img/portada3.jpg" }
];

const lista = document.getElementById("lista");
const titulo = document.getElementById("titulo");

const guardado = JSON.parse(localStorage.getItem("historial")) || [];

let historial = guardado
  .map(function (nombre) {
    return canciones.find(function (c) { return c.titulo === nombre; });
  })
  .filter(Boolean);

let cola = canciones;  // lista que se está recorriendo
let actual = canciones[0];     // canción que suena

function reproducir(cancion) {
  actual = cancion;
  audio.src = cancion.archivo;
  audio.play();
  titulo.textContent = cancion.titulo;
  btnPlay.textContent = "⏸";

  historial = historial.filter(function (c) { return c !== cancion; });
  historial.unshift(cancion);
  const titulos = historial.map(function (c) { return c.titulo; });
  localStorage.setItem("historial", JSON.stringify(titulos));
}

function cambiar(paso) {
  const posicion = (cola.indexOf(actual) + paso + cola.length) % cola.length;
  reproducir(cola[posicion]);
  marcar();
}

function marcar() {
  const items = lista.querySelectorAll("li");
  items.forEach(function (item) {
    const texto = item.querySelector("span").textContent;
    item.classList.toggle("sonando", texto === actual.titulo + " - " + actual.genero);
  });
}


function mostrar(cancionesAMostrar) {
  lista.textContent = ""; // borra la lista anterior

  cancionesAMostrar.forEach(function (cancion) {
    const item = document.createElement("li");
    if (cancion.archivo === audio.getAttribute("src")) {
    item.classList.add("sonando");
    }
    const imagen = document.createElement("img");
imagen.src = cancion.portada;
imagen.alt = "";

const texto = document.createElement("span");
texto.textContent = cancion.titulo + " - " + cancion.genero;

item.appendChild(imagen);
item.appendChild(texto);

    item.addEventListener("click", function () {
  cola = cancionesAMostrar;
  reproducir(cancion);
  mostrar(cancionesAMostrar); // redibuja la lista para resaltar la que suena
});

    lista.appendChild(item);
  });
}

mostrar(canciones); // al abrir, muestra todas

document.getElementById("btnTodas").addEventListener("click", function () {
  mostrar(canciones);
});

document.getElementById("btnPop").addEventListener("click", function () {
  const soloPop = canciones.filter(function (cancion) {
    return cancion.genero === "Pop";
  });
  mostrar(soloPop);
});


document.getElementById("btnRock").addEventListener("click", function () {
  const soloRock = canciones.filter(function (cancion) {
    return cancion.genero === "Rock";
  });
  mostrar(soloRock);
});

document.getElementById("btnHistorial").addEventListener("click", function () {
  mostrar(historial);
});

const barra = document.getElementById("barra");
const tiempo = document.getElementById("tiempo");
const duracion = document.getElementById("duracion");

function formato(segundos) {
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60);
  return m + ":" + String(s).padStart(2, "0");
}

audio.addEventListener("loadedmetadata", function () {
  barra.max = audio.duration;
  duracion.textContent = formato(audio.duration);
});

audio.addEventListener("timeupdate", function () {
  barra.value = audio.currentTime;
  tiempo.textContent = formato(audio.currentTime);
});

barra.addEventListener("input", function () {
  audio.currentTime = barra.value;
});
