import mRecurso from "./mRecurso.js";

export default class mTablet extends mRecurso {
  constructor({
    codigo,
    estudiante,
    diasRetraso,
  }: {
    codigo: string;
    estudiante: string;
    diasRetraso: number;
  }) {
    super({ codigo, estudiante, diasRetraso });
  }

  override montoTotal(): number {
    let total = 3; // seguro fijo por préstamo
    if (this.diasRetraso > 0) {
      total += this.multaBase() + 4; // penalización fija de $4 por bloqueo administrativo
    }
    return total;
  }

  override puntosReputacion(): number {
    const base = super.puntosReputacion();
    if (this.diasRetraso === 0) {
      return base + 5;
    } else {
      return base - 10;
    }
  }
}
