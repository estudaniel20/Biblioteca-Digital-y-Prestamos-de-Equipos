import mBiblioteca from "../models/mBiblioteca.js";
export default class cBiblioteca {
    mBiblioteca = new mBiblioteca();
    vBiblioteca;
    cRecurso;
    constructor(vistaBiblioteca, controladorRecurso) {
        this.vBiblioteca = vistaBiblioteca;
        this.cRecurso = controladorRecurso;
        this.vBiblioteca.onNuevoPrestamo(() => this.procesarUnPrestamo());
    }
    procesarUnPrestamo() {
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
//# sourceMappingURL=cBiblioteca.js.map