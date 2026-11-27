import mLibro from "../models/mLibro.js";
import mTablet from "../models/mTablet.js";
export default class cRecurso {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    solicitarRecurso(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        const datos = {
            codigo: this.vista.codigo,
            estudiante: this.vista.estudiante,
            diasRetraso: this.vista.diasRetraso,
        };
        let recurso;
        if (this.vista.tipo === "libro") {
            recurso = new mLibro({ ...datos, esReserva: this.vista.esReserva });
        }
        else {
            recurso = new mTablet(datos);
        }
        this.callback(recurso);
        this.vista.ocultar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cRecurso.js.map