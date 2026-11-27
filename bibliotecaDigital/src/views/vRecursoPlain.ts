import iRecurso from "../interfaces/iRecurso.js";

export default class vRecursoPlain implements iRecurso {
  private vista: HTMLElement | null;
  private inCodigo: HTMLInputElement;
  private inEstudiante: HTMLInputElement;
  private inDiasRetraso: HTMLInputElement;
  private selTipo: HTMLSelectElement;
  private chkEsReserva: HTMLInputElement;
  private rowEsReserva: HTMLElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;

  constructor() {
    this.vista = document.getElementById("recurso");
    this.inCodigo = document.getElementById("rec_inCodigo") as HTMLInputElement;
    this.inEstudiante = document.getElementById("rec_inEstudiante") as HTMLInputElement;
    this.inDiasRetraso = document.getElementById("rec_inDiasRetraso") as HTMLInputElement;
    this.selTipo = document.getElementById("rec_selTipo") as HTMLSelectElement;
    this.chkEsReserva = document.getElementById("rec_chkEsReserva") as HTMLInputElement;
    this.rowEsReserva = document.getElementById("rec_rowEsReserva") as HTMLElement;
    this.btCancelar = document.getElementById("rec_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("rec_btAceptar") as HTMLButtonElement;

    this.selTipo.onchange = () => this.actualizarCampos();
  }

  private actualizarCampos(): void {
    if (this.selTipo.value === "libro") {
      this.rowEsReserva.hidden = false;
    } else {
      this.rowEsReserva.hidden = true;
    }
  }

  get codigo(): string {
    return this.inCodigo.value.trim();
  }

  get estudiante(): string {
    return this.inEstudiante.value.trim();
  }

  get diasRetraso(): number {
    return this.inDiasRetraso ? +this.inDiasRetraso.value : 0;
  }

  get tipo(): string {
    return this.selTipo.value;
  }

  get esReserva(): boolean {
    return this.chkEsReserva.checked;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    this.inCodigo.value = "";
    this.inEstudiante.value = "";
    this.inDiasRetraso.value = "0";
    this.selTipo.value = "libro";
    this.chkEsReserva.checked = false;
    this.actualizarCampos();
    if (this.vista !== null) {
      this.vista.hidden = false;
    }
  }

  ocultar(): void {
    if (this.vista !== null) {
      this.vista.hidden = true;
    }
  }
}
