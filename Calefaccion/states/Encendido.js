import State from "./State.js";
import Enfriando from "./Enfriando.js";
import Calentando from "./Calentando.js";
import Ecologico from "./Ecologico.js";

export default class Encendido extends State {
  handle(context) {
    const temp = context.simulador.getTemperatura();
    context.ui.actualizarEstado("Monitoreando temperatura actual");
    const min = context.tempMin;
    const max = context.tempMax;
    
    if (temp > max) {
      context.setState(new Enfriando());
    } else if (temp < min) {
      context.setState(new Calentando());
    } else {
      context.setState(new Ecologico());
    }
  }
}