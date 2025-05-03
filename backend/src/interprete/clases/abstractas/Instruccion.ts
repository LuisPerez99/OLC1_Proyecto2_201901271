import { Nodo } from "../../utilidades/Nodo";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";

export abstract class Instruccion {
    constructor(public linea: number, public columna: number, public tipoInstruccion: TipoInstruccion) {}
    public abstract ejecutar(entorno: Entorno): any;

    public abstract ast(): Nodo;
}
