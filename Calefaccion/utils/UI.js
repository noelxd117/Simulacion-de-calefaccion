export default class UI {
  actualizarEstado(texto) {
    document.getElementById("estado").innerText = texto;
  }

  actualizarTemperatura(temp) {
    document.getElementById("temp").innerText = temp + " °C";
  }

  actualizarTimer(segundos) {
    document.getElementById("countdown").innerText = segundos + " s";
  }
  
  limpiarTimer() {
    document.getElementById("countdown").innerText = "--";
  }

  actualizarImagen(tipo) {
    const img = document.getElementById("imagenCasa");

    if (tipo === "frio") {
        img.src = "./imagenes/house_cold.png";
    } else if (tipo === "caliente") {
        img.src = "./imagenes/house_hot.png";
    } else {
        img.src = "./imagenes/house_eco.png";
    }
    }
    

}