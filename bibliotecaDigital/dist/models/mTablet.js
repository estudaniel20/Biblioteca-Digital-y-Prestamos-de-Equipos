import mRecurso from "./mRecurso.js";
export default class mTablet extends mRecurso {
    constructor({ codigo, estudiante, diasRetraso, }) {
        super({ codigo, estudiante, diasRetraso });
    }
    montoTotal() {
        let total = 3; // seguro fijo por préstamo
        if (this.diasRetraso > 0) {
            total += this.multaBase() + 4; // penalización fija de $4 por bloqueo administrativo
        }
        return total;
    }
    puntosReputacion() {
        const base = super.puntosReputacion();
        if (this.diasRetraso === 0) {
            return base + 5;
        }
        else {
            return base - 10;
        }
    }
}
//# sourceMappingURL=mTablet.js.map