export default class mRecurso {
    _codigo = "";
    _estudiante = "";
    _diasRetraso = 0;
    constructor({ codigo, estudiante, diasRetraso, }) {
        this.codigo = codigo;
        this.estudiante = estudiante;
        this.diasRetraso = diasRetraso;
    }
    set codigo(c) {
        this._codigo = c.trim();
    }
    get codigo() {
        return this._codigo;
    }
    set estudiante(e) {
        this._estudiante = e.trim();
    }
    get estudiante() {
        return this._estudiante;
    }
    set diasRetraso(d) {
        this._diasRetraso = +d;
    }
    get diasRetraso() {
        return this._diasRetraso;
    }
    multaBase() {
        return this.diasRetraso * 1;
    }
    puntosReputacion() {
        if (this.diasRetraso === 0) {
            return 10;
        }
        return -5 * this.diasRetraso;
    }
}
//# sourceMappingURL=mRecurso.js.map