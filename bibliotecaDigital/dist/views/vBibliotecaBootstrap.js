export default class vBibliotecaBootstrap {
    btNuevoPrestamo;
    tbPrestamos;
    lblTotalRecaudado;
    lblCantRetrasos;
    lblPorcentajeTablets;
    lblBalanceReputacion;
    constructor() {
        this.btNuevoPrestamo = document.getElementById("body_btNuevoPrestamo");
        this.tbPrestamos = document.getElementById("body_tbPrestamos");
        this.lblTotalRecaudado = document.getElementById("body_lblTotalRecaudado");
        this.lblCantRetrasos = document.getElementById("body_lblCantRetrasos");
        this.lblPorcentajeTablets = document.getElementById("body_lblPorcentajeTablets");
        this.lblBalanceReputacion = document.getElementById("body_lblBalanceReputacion");
    }
    onNuevoPrestamo(callback) {
        this.btNuevoPrestamo.onclick = callback;
    }
    reportar({ codigo, estudiante, montoTotalPrestamo, puntosReputacionPrestamo, totalRecaudado, cantPrestamosConRetraso, porcentajeTablets, balanceReputacion, }) {
        const fila = document.createElement("tr");
        const tdCodigo = document.createElement("td");
        tdCodigo.textContent = codigo;
        const tdEstudiante = document.createElement("td");
        tdEstudiante.textContent = estudiante;
        const tdMonto = document.createElement("td");
        tdMonto.className = "text-end";
        tdMonto.textContent = `$${montoTotalPrestamo.toFixed(2)}`;
        const tdReputacion = document.createElement("td");
        tdReputacion.className = "text-end";
        const formattedRep = puntosReputacionPrestamo >= 0 ? `+${puntosReputacionPrestamo}` : `${puntosReputacionPrestamo}`;
        tdReputacion.textContent = `${formattedRep} pts`;
        fila.append(tdCodigo, tdEstudiante, tdMonto, tdReputacion);
        this.tbPrestamos.appendChild(fila);
        this.lblTotalRecaudado.textContent = `$${totalRecaudado.toFixed(2)}`;
        this.lblCantRetrasos.textContent = `${cantPrestamosConRetraso}`;
        this.lblPorcentajeTablets.textContent = `${porcentajeTablets.toFixed(0)}%`;
        this.lblBalanceReputacion.textContent = `${balanceReputacion >= 0 ? '+' : ''}${balanceReputacion} pts`;
    }
}
//# sourceMappingURL=vBibliotecaBootstrap.js.map