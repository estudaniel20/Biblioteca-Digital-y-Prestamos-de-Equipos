import mTablet from "./mTablet.js";
export default class mBiblioteca {
    acTotalRecaudado = 0;
    cantPrestamos = 0;
    cantRetrasos = 0;
    cantTablets = 0;
    acBalanceReputacion = 0;
    procesarRecurso(recurso) {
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
    totalRecaudado() {
        return this.acTotalRecaudado;
    }
    cantidadPrestamosConRetraso() {
        return this.cantRetrasos;
    }
    porcentajePrestamosTablets() {
        return this.cantPrestamos !== 0 ? (this.cantTablets / this.cantPrestamos) * 100 : 0;
    }
    balanceNetoReputacion() {
        return this.acBalanceReputacion;
    }
}
//# sourceMappingURL=mBiblioteca.js.map