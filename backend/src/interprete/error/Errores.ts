import { TipoError } from "./TipoError";

export class Errores {
    constructor(
        public descripcion: string,
        public tipo: TipoError,
        public linea: number,
        public columna: number,
    ) {
        this.descripcion = descripcion;
        this.tipo = tipo;
        this.linea = linea;
        this.columna = columna;
    }

    public toString(): string {
        return `Error: ${this.descripcion} - Tipo: ${TipoError[this.tipo]} - Linea: ${this.linea} - Columna: ${this.columna}`;
    }

    public getData(): string [] {
        return [this.descripcion, String(this.tipo), String(this.linea), String(this.columna)];
    }
}
