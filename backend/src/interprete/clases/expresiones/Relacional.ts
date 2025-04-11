import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";

export class Relacional extends Expresion {
    constructor(linea: number, columna: number, public exp1: Expresion, public exp2: Expresion, public operador: TipoExpresion) {
        super(linea, columna, TipoExpresion.RELACIONAL);
    }
}
