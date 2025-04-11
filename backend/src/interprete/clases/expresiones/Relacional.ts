import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";

export class Relacional extends Expresion {
    private tipo: Tipo = Tipo.NULL;
    constructor(linea: number, columna: number, public exp1: Expresion, public operador: string, public exp2: Expresion) {
        super(linea, columna, TipoExpresion.RELACIONAL);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        switch (this.operador) {
            case '==':
                return this.igual(entorno);
            default:
                throw new Error(`Error: Operador '${this.operador}' no reconocido.`);
        }
    }
}
