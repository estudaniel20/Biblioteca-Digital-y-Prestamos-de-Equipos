export default interface iBiblioteca {
  onNuevoPrestamo(callback: () => void): void;
  reportar(datos: {
    codigo: string;
    estudiante: string;
    montoTotalPrestamo: number;
    puntosReputacionPrestamo: number;
    totalRecaudado: number;
    cantPrestamosConRetraso: number;
    porcentajeTablets: number;
    balanceReputacion: number;
  }): void;
}
