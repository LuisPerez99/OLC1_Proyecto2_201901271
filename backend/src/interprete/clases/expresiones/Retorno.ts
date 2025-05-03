import { Nodo } from "../../utilidades/Nodo";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";

export class Retorno extends Expresion {
    constructor(linea: number, columna: number, private valor: Expresion | null) {
        super(linea, columna, TipoExpresion.RETORNO);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        if (this.valor === null) {
            return { valor: "Retorno", tipo: Tipo.NULL };
        }
        const valorResultado: TipoRetorno = this.valor.ejecutar(entorno);
        console.log("Valor de retorno:", valorResultado);
        return { valor: valorResultado.valor, tipo: valorResultado.tipo };
    }

    public ast(): Nodo {
        const nodo = new Nodo("RETORNO");
        if (this.valor !== null) {
            nodo.pushHijo(this.valor.ast());
        }
        return nodo;
    }
}
