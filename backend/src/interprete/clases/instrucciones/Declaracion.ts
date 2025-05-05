import { Expresion } from "../abstractas/Expresion";
import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";

export class Declaracion extends Instruccion {
    constructor(linea: number, columna: number, private id: string | string[], private tipo: Tipo | Tipo[], private valor: Expresion | null) {
        super(linea, columna, TipoInstruccion.DECLARACION);
    }

    public ejecutar(entorno: Entorno): any {
        if (typeof this.id === 'string' && typeof this.tipo === 'number' && this.valor) {
            const valor: TipoRetorno = this.valor?.ejecutar(entorno);
            if (valor.tipo === this.tipo) {
                entorno.guardarVariable(this.id, valor.valor, this.tipo, this.linea, this.columna);
            } else {
                
            }
        }
        
        if (Array.isArray(this.id) && Array.isArray(this.valor) && typeof this.tipo === 'number' && this.valor) {
            let listaValores: TipoRetorno[] = this.valor;
            if (this.id.length === listaValores.length) {
                for (let i = 0; i < this.id.length; i++) {
                    if (listaValores[i].tipo === this.tipo) {
                        entorno.guardarVariable(this.id[i], listaValores[i].valor, this.tipo, this.linea, this.columna);
                    }
                }
            }
        }
    }

    public ast(): Nodo {
        const nodo = new Nodo("Declaracion");
        if (typeof this.id === 'string') {
            nodo.pushHijo(new Nodo(this.id));
        } else {
            for (let i = 0; i < this.id.length; i++) {
                nodo.pushHijo(new Nodo(this.id[i]));
            }
        }
        if (typeof this.tipo === 'number') {
            nodo.pushHijo(new Nodo(Tipo[this.tipo]));
        } else {
            for (let i = 0; i < this.tipo.length; i++) {
                nodo.pushHijo(new Nodo(Tipo[this.tipo[i]]));
            }
        }
        if (this.valor) {
            nodo.pushHijo(this.valor.ast());
        }
        return nodo;
    }
}
