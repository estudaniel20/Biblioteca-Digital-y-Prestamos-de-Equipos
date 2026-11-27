import mRecurso from "./mRecurso.js";
import mTablet from "./mTablet.js";

export default class mBiblioteca {
  private acTotalRecaudado: number = 0;
  private cantPrestamos: number = 0;
  private cantRetrasos: number = 0;
  private cantTablets: number = 0;
  private acBalanceReputacion: number = 0;

  procesarRecurso(recurso: mRecurso): void {
    this.acTotalRecaudado += recurso.montoTotal();
    this.cantPrestamos++;

    if (recurso.diasRetraso > 0) {
      this.cantRetrasos++;
    }

    if (recurso instanceof mTablet) {
      this.cantTablets++;
    }

    this.acBalanceReputacion += recurso.puntosReputacion();
  }

  totalRecaudado(): number {
    return this.acTotalRecaudado;
  }

  cantidadPrestamosConRetraso(): number {
    return this.cantRetrasos;
  }

  porcentajePrestamosTablets(): number {
    return this.cantPrestamos !== 0 ? (this.cantTablets / this.cantPrestamos) * 100 : 0;
  }

  balanceNetoReputacion(): number {
    return this.acBalanceReputacion;
  }
}
