export default abstract class mRecurso {
  private _codigo: string = "";
  private _estudiante: string = "";
  private _diasRetraso: number = 0;

  constructor({
    codigo,
    estudiante,
    diasRetraso,
  }: {
    codigo: string;
    estudiante: string;
    diasRetraso: number;
  }) {
    this.codigo = codigo;
    this.estudiante = estudiante;
    this.diasRetraso = diasRetraso;
  }

  set codigo(c: string) {
    this._codigo = c.trim();
  }

  get codigo(): string {
    return this._codigo;
  }

  set estudiante(e: string) {
    this._estudiante = e.trim();
  }

  get estudiante(): string {
    return this._estudiante;
  }

  set diasRetraso(d: number) {
    this._diasRetraso = +d;
  }

  get diasRetraso(): number {
    return this._diasRetraso;
  }

  multaBase(): number {
    return this.diasRetraso * 1;
  }

  abstract montoTotal(): number;

  puntosReputacion(): number {
    if (this.diasRetraso === 0) {
      return 10;
    }
    return -5 * this.diasRetraso;
  }
}
