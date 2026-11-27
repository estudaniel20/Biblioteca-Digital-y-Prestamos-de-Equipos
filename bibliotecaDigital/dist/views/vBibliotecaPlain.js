export default class vBibliotecaPlain {
    vista;
    btNuevoPrestamo;
    listaPrestamos;
    lblTotalRecaudado;
    lblCantRetrasos;
    lblPorcentajeTablets;
    lblBalanceReputacion;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoPrestamo = document.getElementById("body_btNuevoPrestamo");
        this.listaPrestamos = document.getElementById("body_listaPrestamos");
        this.lblTotalRecaudado = document.getElementById("body_lblTotalRecaudado");
        this.lblCantRetrasos = document.getElementById("body_lblCantRetrasos");
        this.lblPorcentajeTablets = document.getElementById("body_lblPorcentajeTablets");
        this.lblBalanceReputacion = document.getElementById("body_lblBalanceReputacion");
    }
    onNuevoPrestamo(callback) {
        this.btNuevoPrestamo.onclick = callback;
    }
    reportar({ codigo, estudiante, montoTotalPrestamo, puntosReputacionPrestamo, totalRecaudado, cantPrestamosConRetraso, porcentajeTablets, balanceReputacion, }) {
        const item = document.createElement("div");
        const formattedRep = puntosReputacionPrestamo >= 0 ? `+${puntosReputacionPrestamo}` : `${puntosReputacionPrestamo}`;
        item.innerHTML = `Préstamo ${codigo} (${estudiante}): <strong>$${montoTotalPrestamo.toFixed(2)}</strong> &rarr; Reputación: <strong>${formattedRep} pts</strong>`;
        this.listaPrestamos.appendChild(item);
        this.lblTotalRecaudado.textContent = `$${totalRecaudado.toFixed(2)}`;
        this.lblCantRetrasos.textContent = `${cantPrestamosConRetraso}`;
        this.lblPorcentajeTablets.textContent = `${porcentajeTablets.toFixed(0)}%`;
        this.lblBalanceReputacion.textContent = `${balanceReputacion >= 0 ? '+' : ''}${balanceReputacion} pts`;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vBibliotecaPlain.js.map