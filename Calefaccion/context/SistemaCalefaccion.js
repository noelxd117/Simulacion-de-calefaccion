import Apagado from "../states/Apagado.js";
import SimuladorTemperatura from "../simulation/SimuladorTemperatura.js";
import UI from "../utils/UI.js"


export default class SistemaCalefaccion {
  constructor(min, max) {
    this.tempMin = min;
    this.tempMax = max;

    this.simulador = new SimuladorTemperatura();
    this.state = new Apagado();
    this.ui = new UI();
  }
  
  setState(state) {
    this.state = state;
  }

  request() {
    this.state.handle(this);
  }
}