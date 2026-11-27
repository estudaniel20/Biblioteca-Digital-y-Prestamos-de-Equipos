export default interface iRecurso {
  get codigo(): string;
  get estudiante(): string;
  get diasRetraso(): number;
  get tipo(): string;
  get esReserva(): boolean;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
