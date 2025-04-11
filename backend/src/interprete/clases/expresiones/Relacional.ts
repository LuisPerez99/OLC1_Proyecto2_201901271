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

    igual(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);

        if (valor1.tipo === valor2.tipo) {
            return { valor: valor1.valor === valor2.valor, tipo: Tipo.BOOLEANO };
        } else {
            return { valor: false, tipo: Tipo.BOOLEANO };
        }
    }
}
