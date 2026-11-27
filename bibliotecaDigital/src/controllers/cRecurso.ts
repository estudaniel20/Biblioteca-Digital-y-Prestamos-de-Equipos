import iRecurso from "../interfaces/iRecurso.js";
import mRecurso from "../models/mRecurso.js";
import mLibro from "../models/mLibro.js";
import mTablet from "../models/mTablet.js";

export default class cRecurso {
  private vista: iRecurso;
  private callback!: (recurso: mRecurso | null) => void;

  constructor(vista: iRecurso) {
    this.vista = vista;
    this.vista.onAceptar(() => this.btAceptarOnClick());
    this.vista.onCancelar(() => this.btCancelarOnClick());
  }

  solicitarRecurso(callback: (recurso: mRecurso | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btAceptarOnClick(): void {
    const datos = {
      codigo: this.vista.codigo,
      estudiante: this.vista.estudiante,
      diasRetraso: this.vista.diasRetraso,
    };

    let recurso: mRecurso;

    if (this.vista.tipo === "libro") {
      recurso = new mLibro({ ...datos, esReserva: this.vista.esReserva });
    } else {
      recurso = new mTablet(datos);
    }

    this.callback(recurso);
    this.vista.ocultar();
  }

  private btCancelarOnClick(): void {
    this.callback(null);
    this.vista.ocultar();
  }
}
