export default class Timer {
  programarApagado(callback, tiempoSeg, ui) {
    let restante = tiempoSeg;

    const intervalo = setInterval(() => {
      ui.actualizarTimer(restante);
      restante--;

      if (restante < 0) {
        clearInterval(intervalo);
        ui.limpiarTimer();
        callback();
      }
    }, 1000);
  }
}