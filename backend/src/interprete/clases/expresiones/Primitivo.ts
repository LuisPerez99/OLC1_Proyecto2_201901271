import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";

export class Primitivo extends Expresion {
    constructor(linea: number, columna: number, public valor: any, public tipo: Tipo) {
        super(linea, columna, TipoExpresion.PRIMITIVO);
    }

    public ejecutar(_: Entorno): TipoRetorno {
        switch (this.tipo) {
            case Tipo.ENTERO:
                return { valor: parseInt(this.valor), tipo: this.tipo };
            case Tipo.DECIMAL:
                return { valor: parseFloat(this.valor), tipo: this.tipo };
            case Tipo.CADENA:
                return { valor: this.valor.toString(), tipo: this.tipo };
            case Tipo.BOOLEANO:
                return { valor: this.valor.toString() === 'verdadero', tipo: this.tipo };
            case Tipo.CARACTER:
                return { valor: this.valor.toString().charCodeAt(0), tipo: this.tipo };
            default:
                return { valor: this.valor, tipo: this.tipo };
        }
    }

    public ast(): Nodo {
        let nodo = new Nodo("Primitivo");
        nodo.pushHijo(this.valor.toString());
        return nodo;
    }
}
