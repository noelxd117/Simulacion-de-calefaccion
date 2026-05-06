import State from "./State.js";
import Encendido from "./Encendido.js";

export default class Calentando extends State {
    handle(context) {
    context.ui.actualizarEstado("🔥 Calentando");
    context.simulador.subirTemperatura();
    context.ui.actualizarImagen("caliente");

    context.setState(new Encendido());
    }
}