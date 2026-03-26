const opciones = ["piedra", "papel", "tijera"]

function elegirCompu() {
  const numeroRandom = Math.floor(Math.random() * 3)
  return opciones[numeroRandom]
}
const botones = document.querySelectorAll("button")

botones.forEach(function(boton) {
  boton.addEventListener("click", function() {

    const eleccionUsuario = boton.dataset.opcion
    const eleccionCompu = elegirCompu()
    const resultado = ganador(eleccionUsuario, eleccionCompu) // 👈 problema 2

    const parrafo = document.getElementById("resultado")
    parrafo.textContent = "Tú: " + eleccionUsuario + " | Compu: " + eleccionCompu + " → " + resultado

  })
})
    
function ganador(eleccionUsuario, eleccionCompu) { 
  if (eleccionUsuario === eleccionCompu) {
    return "Empate 😶"
  } else if (eleccionUsuario === "piedra" && eleccionCompu === "tijera") {
    return "Ganaste! 🎆💪🔥"
  } else if (eleccionUsuario === "papel" && eleccionCompu === "piedra") {
    return "Ganaste! 🎆💪🔥"
  } else if (eleccionUsuario === "tijera" && eleccionCompu === "papel") {
    return "Ganaste! 🎆💪🔥"
  } else {
    return "Perdiste 😝"
  }
}

botones.forEach(function(boton) {
  boton.addEventListener("click", function() {

    const eleccionUsuario = boton.dataset.opcion
    const eleccionCompu = elegirCompu()
    const resultado = ganador(eleccionUsuario, eleccionCompu)

    const parrafo = document.getElementById("resultado")
    parrafo.textContent = "Tú: " + eleccionUsuario + " | Compu: " + eleccionCompu + " → " + resultado

  })
})