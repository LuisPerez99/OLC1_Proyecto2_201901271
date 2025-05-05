import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Nodo } from "../../utilidades/Nodo";

export class TipoDato extends Expresion {
    constructor(public linea: number, public columna: number, public expresion: Expresion) {
        super(linea, columna, TipoExpresion.TIPO);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const valor: TipoRetorno = this.expresion.ejecutar(entorno);
        console.log("Valor de la expresión:", valor);
        if (valor.tipo === Tipo.ENTERO) {
            return { valor: "entero", tipo: Tipo.CADENA };
        } 
        if (valor.tipo === Tipo.DECIMAL) {
            return { valor: "decimal", tipo: Tipo.CADENA };
        }
        if (valor.tipo === Tipo.CADENA) {
            return { valor: "cadena", tipo: Tipo.CADENA };
        }
        if (valor.tipo === Tipo.BOOLEANO) {
            return { valor: "booleano", tipo: Tipo.CADENA };
        }
        if (valor.tipo === Tipo.CARACTER) {
            return { valor: "caracter", tipo: Tipo.CADENA };
        }
        if (valor.tipo === Tipo.NULL) {
            return { valor: "null", tipo: Tipo.CADENA };
        }
        return { valor: null, tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo = new Nodo("TIPO", "");
        const nodoExpresion = this.expresion.ast();
        nodo.pushHijo(nodoExpresion);
        return nodo;
    }
}
    