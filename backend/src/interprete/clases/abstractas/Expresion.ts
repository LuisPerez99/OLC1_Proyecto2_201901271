import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../../clases/entorno/Entorno";

export abstract class Expresion {
    constructor(public linea: number, public columna: number, public tipoExpresion: TipoExpresion) {}
    public abstract ejecutar(entorno: Entorno): TipoRetorno;
}
