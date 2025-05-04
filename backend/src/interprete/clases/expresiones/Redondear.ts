import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { salidasConsola } from "../../utilidades/Salida";
import { Nodo } from "../../utilidades/Nodo";

export class Redondear extends Expresion {
    constructor(public linea: number, public columna: number, public expresion: Expresion) {
        super(linea, columna, TipoExpresion.REDONDEAR);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const valor: TipoRetorno = this.expresion.ejecutar(entorno);
        if (valor instanceof Error) {
            return valor;
        }

        if (typeof valor.valor === "number" && valor.tipo === Tipo.DECIMAL) {
            return { valor: Math.round(valor.valor), tipo: Tipo.ENTERO };
        }
        salidasConsola.push("Error: La expresión no es un número");
        return { valor: null, tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo = new Nodo("REDONDEAR", "");
        const nodoExpresion = this.expresion.ast();
        nodo.pushHijo(nodoExpresion);
        return nodo;
    }
}