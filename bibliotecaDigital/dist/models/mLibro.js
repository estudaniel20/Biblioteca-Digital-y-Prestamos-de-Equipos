import mRecurso from "./mRecurso.js";
export default class mLibro extends mRecurso {
    _esReserva = false;
    constructor({ codigo, estudiante, diasRetraso, esReserva, }) {
        super({ codigo, estudiante, diasRetraso });
        this.esReserva = esReserva;
    }
    set esReserva(r) {
        this._esReserva = r;
    }
    get esReserva() {
        return this._esReserva;
    }
    montoTotal() {
        if (this.diasRetraso === 0) {
            return 0;
        }
        let total = this.multaBase();
        if (this.esReserva) {
            total += this.diasRetraso * 0.5;
        }
        return total;
    }
    puntosReputacion() {
        const base = super.puntosReputacion();
        if (this.diasRetraso > 0 && this.esReserva) {
            return base * 2;
        }
        return base;
    }
}
//# sourceMappingURL=mLibro.js.map