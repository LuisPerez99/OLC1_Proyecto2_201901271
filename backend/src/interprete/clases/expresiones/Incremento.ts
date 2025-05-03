import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo"
import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Nodo } from "../../utilidades/Nodo";

export class Incremento extends Instruccion {
    constructor(linea: number, columna: number, public exp: Expresion) {
        super(linea, columna, TipoInstruccion.INCREMENTO);
    }

    public ejecutar(entorno: Entorno) {
        const valor: TipoRetorno = this.exp.ejecutar(entorno);

        if (valor.tipo === Tipo.ENTERO || valor.tipo === Tipo.DECIMAL) {
            const nuevoValor = Number(valor.valor) + 1;
            if ('id' in this.exp && typeof this.exp.id === 'string') {
                const id: string = this.exp.id;
                entorno.setVariable(id, nuevoValor, valor.tipo);
            }
        } else {
            throw new Error(`Error: No se puede incrementar el valor de tipo ${valor.tipo}`);
        }
    }

    public ast(): Nodo {
        const nodo = new Nodo("INCREMENTO");
        const nodoExp = this.exp.ast();
        nodo.pushHijo(nodoExp);
        return nodo;
    }
}
