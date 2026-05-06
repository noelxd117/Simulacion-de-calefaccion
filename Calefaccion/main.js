import SistemaCalefaccion from "./context/SistemaCalefaccion.js";
import Encendido from "./states/Encendido.js";
import Apagado from "./states/Apagado.js";
import Timer from "./utils/Timer.js";

let sistema = null;
let intervalo = null;

const iniciar = () => {
  const min = parseInt(document.getElementById("min").value);
  const max = parseInt(document.getElementById("max").value);

  sistema = new SistemaCalefaccion(min, max);
  sistema.setState(new Encendido());

  intervalo = setInterval(() => {
    sistema.request();

  const temp = sistema.simulador.getTemperatura();
  sistema.ui.actualizarTemperatura(temp);

}, 1000);
};

const apagar = () => {
  clearInterval(intervalo);
  sistema.setState(new Apagado());
};

const programarApagado = () => {
  const tiempo = parseInt(document.getElementById("timer").value);
  const timer = new Timer();

  timer.programarApagado(() => {
    apagar();
    alert("Sistema apagado automáticamente");
  }, tiempo, sistema.ui);
};

window.iniciar = iniciar;
window.apagar = apagar;
window.programarApagado = programarApagado;