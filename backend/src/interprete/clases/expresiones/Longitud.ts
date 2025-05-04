import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { salidasConsola } from "../../utilidades/Salida";
import { Nodo } from "../../utilidades/Nodo";

export class Longitud extends Expresion {
    constructor(public linea: number, public columna: number, public expresion: Expresion) {
        super(linea, columna, TipoExpresion.LONGITUD);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const valor: TipoRetorno = this.expresion.ejecutar(entorno);
        if (valor instanceof Error) {
            return valor;
        }

        if (typeof valor.valor === "string" && valor.tipo === Tipo.CADENA) {
            return { valor: valor.valor.length, tipo: Tipo.ENTERO };
        }
        salidasConsola.push("Error: La expresión no es una cadena");
        return { valor: null, tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo = new Nodo("LONGITUD", "");
        const nodoExpresion = this.expresion.ast();
        nodo.pushHijo(nodoExpresion);
        return nodo;
    }
}