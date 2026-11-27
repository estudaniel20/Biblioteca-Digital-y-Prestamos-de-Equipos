import mRecurso from "./mRecurso.js";

export default class mLibro extends mRecurso {
  private _esReserva: boolean = false;

  constructor({
    codigo,
    estudiante,
    diasRetraso,
    esReserva,
  }: {
    codigo: string;
    estudiante: string;
    diasRetraso: number;
    esReserva: boolean;
  }) {
    super({ codigo, estudiante, diasRetraso });
    this.esReserva = esReserva;
  }

  set esReserva(r: boolean) {
    this._esReserva = r;
  }

  get esReserva(): boolean {
    return this._esReserva;
  }

  override montoTotal(): number {
    if (this.diasRetraso === 0) {
      return 0;
    }
    let total = this.multaBase();
    if (this.esReserva) {
      total += this.diasRetraso * 0.5;
    }
    return total;
  }

  override puntosReputacion(): number {
    const base = super.puntosReputacion();
    if (this.diasRetraso > 0 && this.esReserva) {
      return base * 2;
    }
    return base;
  }
}
