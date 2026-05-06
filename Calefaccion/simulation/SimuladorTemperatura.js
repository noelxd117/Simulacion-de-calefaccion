export default class SimuladorTemperatura {
  constructor() {
    this.temperatura = this.randomInicial();
  }

  randomInicial() {
    return Math.floor(Math.random() * 10) + 18; // 18–28
  }

  getTemperatura() {
    // cambio natural leve
    this.temperatura += (Math.random() - 0.5);
    return parseFloat(this.temperatura.toFixed(2));
  }

  subirTemperatura() {
    this.temperatura += 1;
  }

  bajarTemperatura() {
    this.temperatura -= 1;
  }
}