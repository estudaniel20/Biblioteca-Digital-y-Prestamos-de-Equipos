import iBiblioteca from "../interfaces/iBiblioteca.js";

export default class vBibliotecaPlain implements iBiblioteca {
  private vista: HTMLElement | null;
  private btNuevoPrestamo: HTMLButtonElement;
  private listaPrestamos: HTMLElement;
  private lblTotalRecaudado: HTMLElement;
  private lblCantRetrasos: HTMLElement;
  private lblPorcentajeTablets: HTMLElement;
  private lblBalanceReputacion: HTMLElement;

  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoPrestamo = document.getElementById("body_btNuevoPrestamo") as HTMLButtonElement;
    this.listaPrestamos = document.getElementById("body_listaPrestamos") as HTMLElement;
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
    const item = document.createElement("div");
    const formattedRep = puntosReputacionPrestamo >= 0 ? `+${puntosReputacionPrestamo}` : `${puntosReputacionPrestamo}`;
    item.innerHTML = `Préstamo ${codigo} (${estudiante}): <strong>$${montoTotalPrestamo.toFixed(2)}</strong> &rarr; Reputación: <strong>${formattedRep} pts</strong>`;
    this.listaPrestamos.appendChild(item);

    this.lblTotalRecaudado.textContent = `$${totalRecaudado.toFixed(2)}`;
    this.lblCantRetrasos.textContent = `${cantPrestamosConRetraso}`;
    this.lblPorcentajeTablets.textContent = `${porcentajeTablets.toFixed(0)}%`;
    this.lblBalanceReputacion.textContent = `${balanceReputacion >= 0 ? '+' : ''}${balanceReputacion} pts`;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
