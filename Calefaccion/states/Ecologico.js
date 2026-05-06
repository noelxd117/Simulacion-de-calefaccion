import State from "./State.js";
import Encendido from "./Encendido.js";

export default class Ecologico extends State {
    handle(context) {
    context.ui.actualizarEstado("🌱 Modo ecológico");
    context.ui.actualizarImagen("normal");
    
    const temp = context.simulador.getTemperatura();
    
    if (temp < context.tempMin || temp > context.tempMax) {
        context.setState(new Encendido());
    }
    }
}