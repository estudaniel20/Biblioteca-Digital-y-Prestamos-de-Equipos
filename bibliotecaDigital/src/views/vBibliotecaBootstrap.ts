import iBiblioteca from "../interfaces/iBiblioteca.js";

export default class vBibliotecaBootstrap implements iBiblioteca {
  private btNuevoPrestamo: HTMLButtonElement;
  private tbPrestamos: HTMLElement;
  private lblTotalRecaudado: HTMLElement;
  private lblCantRetrasos: HTMLElement;
  private lblPorcentajeTablets: HTMLElement;
  private lblBalanceReputacion: HTMLElement;

  constructor() {
    this.btNuevoPrestamo = document.getElementById("body_btNuevoPrestamo") as HTMLButtonElement;
    this.tbPrestamos = document.getElementById("body_tbPrestamos") as HTMLElement;
    this.lblTotalRecaudado = document.getElementById("body_lblTotalRecaudado") as HTMLElement;
    this.lblCantRetrasos = document.getElementById("body_lblCantRetrasos") as HTMLElement;
    this.lblPorcentajeTablets = document.getElementById("body_lblPorcentajeTablets") as HTMLElement;
    this.lblBalanceReputacion = document.getElementById("body_lblBalanceReputacion") as HTMLElement;
  }

  onNuevoPrestamo(callback: () => void): void {
    this.btNuevoPrestamo.onclick = callback;
  }

  reportar({
    codigo,
    estudiante,
    montoTotalPrestamo,
    puntosReputacionPrestamo,
    totalRecaudado,
    cantPrestamosConRetraso,
    porcentajeTablets,
    balanceReputacion,
  }: {
    codigo: string;
    estudiante: string;
    montoTotalPrestamo: number;
    puntosReputacionPrestamo: number;
    totalRecaudado: number;
    cantPrestamosConRetraso: number;
    porcentajeTablets: number;
    balanceReputacion: number;
  }): void {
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
