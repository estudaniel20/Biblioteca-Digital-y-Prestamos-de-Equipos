import mBiblioteca from "../models/mBiblioteca.js";
import iBiblioteca from "../interfaces/iBiblioteca.js";
import cRecurso from "./cRecurso.js";

export default class cBiblioteca {
  private mBiblioteca: mBiblioteca = new mBiblioteca();
  private vBiblioteca: iBiblioteca;
  private cRecurso: cRecurso;

  constructor(vistaBiblioteca: iBiblioteca, controladorRecurso: cRecurso) {
    this.vBiblioteca = vistaBiblioteca;
    this.cRecurso = controladorRecurso;

    this.vBiblioteca.onNuevoPrestamo(() => this.procesarUnPrestamo());
  }

  private procesarUnPrestamo(): void {
    this.cRecurso.solicitarRecurso((recurso) => {
      if (recurso !== null) {
        this.mBiblioteca.procesarRecurso(recurso);

        this.vBiblioteca.reportar({
          codigo: recurso.codigo,
          estudiante: recurso.estudiante,
          montoTotalPrestamo: recurso.montoTotal(),
          puntosReputacionPrestamo: recurso.puntosReputacion(),
          totalRecaudado: this.mBiblioteca.totalRecaudado(),
          cantPrestamosConRetraso: this.mBiblioteca.cantidadPrestamosConRetraso(),
          porcentajeTablets: this.mBiblioteca.porcentajePrestamosTablets(),
          balanceReputacion: this.mBiblioteca.balanceNetoReputacion(),
        });
      }
    });
  }
}
