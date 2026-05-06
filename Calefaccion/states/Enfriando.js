import State from "./State.js";
import Encendido from "./Encendido.js";

export default class Enfriando extends State {
    handle(context) {
    context.ui.actualizarEstado("❄️ Enfriando");
    context.simulador.bajarTemperatura();
    context.ui.actualizarImagen("frio");

    context.setState(new Encendido());
    }
}