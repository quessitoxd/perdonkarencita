const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const mensaje = document.getElementById("mensaje");
const imagen = document.getElementById("imagen");

let noCount = 0;

const imagenes = [
  "foto (1).jpg",
  "foto (2).jpg",
  "foto (3).jpg",
  "foto (4).jpg",
  "foto (5).jpg",
  "foto (6).jpg",
  "foto (7).jpg",
  "foto (8).jpg",
  "foto (9).jpg",
  "foto (10).jpg",
  "foto (11).jpg",
  "foto (12).jpg"
];

const frasesNo = [
  "No",
  "¿Segura?",
  "Porfa ",
  "Perdóname",
  "No lo haré otra vez",
  "Me duele ",
  "Ya aprendí",
  "No seas así ",
  "Me rompes el corazón",
  "Última oportunidad..."
];

btnNo.addEventListener("click", () => {
  if (noCount < imagenes.length) {
    imagen.src = `img/${imagenes[noCount]}`;
    btnNo.textContent = frasesNo[Math.min(noCount, frasesNo.length - 1)];
    btnSi.style.fontSize = `${2.2 + noCount * 0.3}rem`;
    noCount++;
  } else {
    btnNo.style.display = "none";
  }
});

btnSi.addEventListener("click", () => {
  mensaje.textContent = "Garciiias karencita soy bien webona pero te recompensare por mi pendejada";
  imagen.src = "img/foto (12).jpg";
  document.querySelector(".buttons").style.display = "none";
});
