import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";

export class Lista extends Expresion {
    constructor(linea: number, columna: number, public lista: Expresion[]) {
        super(linea, columna, TipoExpresion.LISTA);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const listaValores: TipoRetorno[] = [];

        for (const exp of this.lista) {
            const valor: TipoRetorno = exp.ejecutar(entorno);
            listaValores.push(valor);
        }

        return { valor: listaValores, tipo: Tipo.LISTA };
    }
}
