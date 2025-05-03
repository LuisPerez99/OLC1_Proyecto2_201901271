import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Nodo } from "../../utilidades/Nodo";

export class Imprimir extends Instruccion {
    constructor(linea: number, columna: number, private expresion: Expresion, private isNl: boolean = false) {
        super(linea, columna, TipoInstruccion.IMPRIMIR);
    }

    public ejecutar(entorno: Entorno): any {
        if (this.isNl) {
            let valor = this.expresion ? this.expresion.ejecutar(entorno) : null;
            entorno.setPrint(valor ? valor.valor + '\n' : '');
        }
        
        if (!this.isNl) {
            let valor = this.expresion ? this.expresion.ejecutar(entorno) : null;
            entorno.setPrint(valor ? valor.valor : '');
        }
    }

    public ast(): Nodo {
        let nodo = new Nodo('IMPRIMIR');
        let hijo = this.expresion.ast();
        nodo.pushHijo(hijo);
        return nodo;
    }
}
