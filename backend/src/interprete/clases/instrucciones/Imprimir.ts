import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";

export class Imprimir extends Instruccion {
    constructor(linea: number, columna: number, private expresion: Expresion, private isNl: boolean = false) {
        super(linea, columna, TipoInstruccion.IMPRIMIR);
    }

    public ejecutar(entorno: Entorno): any {
        if (this.isNl) {
            let valor = this.expresion ? this.expresion.ejecutar(entorno) : null;
            if (Array.isArray(valor?.valor)) {
                entorno.setPrint(valor ? JSON.stringify(valor.valor) + '\n' : '')
            } else {
                entorno.setPrint(valor ? valor.valor + '\n' : '\n');
            }
        }

        if (!this.isNl) {
            let valor = this.expresion ? this.expresion.ejecutar(entorno) : null;
            if (Array.isArray(valor?.valor)) {
                entorno.setPrint(valor ? JSON.stringify(valor.valor): '')
            } else {
                entorno.setPrint(valor ? valor.valor : '');
            }
        }
    }
}
