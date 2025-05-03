import { Expresion } from "../abstractas/Expresion";
import { Simbolo } from "../entorno/Simbolo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { isMap } from "util/types";
import { Nodo } from "../../utilidades/Nodo";

export class AccesoId extends Expresion {
    constructor(linea: number, columna: number, public id: string) {
        super(linea, columna, TipoExpresion.ACCESO_ID);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const valor: Simbolo | null = entorno.getVariable(this.id);
        if (valor) {
            return { valor: valor.valor, tipo: valor.tipo };
        }
        return { valor: 'null', tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("AccesoId");
        const idNodo: Nodo = new Nodo(this.id);
        nodo.pushHijo(idNodo);
        return nodo;
    }
}

