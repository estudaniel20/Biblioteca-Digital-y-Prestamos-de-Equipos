export default class vRecursoPlain {
    vista;
    inCodigo;
    inEstudiante;
    inDiasRetraso;
    selTipo;
    chkEsReserva;
    rowEsReserva;
    btCancelar;
    btAceptar;
    constructor() {
        this.vista = document.getElementById("recurso");
        this.inCodigo = document.getElementById("rec_inCodigo");
        this.inEstudiante = document.getElementById("rec_inEstudiante");
        this.inDiasRetraso = document.getElementById("rec_inDiasRetraso");
        this.selTipo = document.getElementById("rec_selTipo");
        this.chkEsReserva = document.getElementById("rec_chkEsReserva");
        this.rowEsReserva = document.getElementById("rec_rowEsReserva");
        this.btCancelar = document.getElementById("rec_btCancelar");
        this.btAceptar = document.getElementById("rec_btAceptar");
        this.selTipo.onchange = () => this.actualizarCampos();
    }
    actualizarCampos() {
        if (this.selTipo.value === "libro") {
            this.rowEsReserva.hidden = false;
        }
        else {
            this.rowEsReserva.hidden = true;
        }
    }
    get codigo() {
        return this.inCodigo.value.trim();
    }
    get estudiante() {
        return this.inEstudiante.value.trim();
    }
    get diasRetraso() {
        return this.inDiasRetraso ? +this.inDiasRetraso.value : 0;
    }
    get tipo() {
        return this.selTipo.value;
    }
    get esReserva() {
        return this.chkEsReserva.checked;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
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
    ocultar() {
        if (this.vista !== null) {
            this.vista.hidden = true;
        }
    }
}
//# sourceMappingURL=vRecursoPlain.js.map