import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { TipoRetorno } from "../../utilidades/Tipo";
import { Expresion } from "../abstractas/Expresion";
import { Nodo } from "../../utilidades/Nodo";

export class Asignacion extends Instruccion {
    constructor(linea: number, columna: number, private id: string | string[], private valor: Expresion) {
        super(linea, columna, TipoInstruccion.ASIGNACION);
    }

    public ejecutar(entorno: Entorno): any {
        if (typeof this.id === 'string') {
            const valor: TipoRetorno = this.valor.ejecutar(entorno);

            if (valor.tipo === entorno.getVariable(this.id)?.tipo) {
                entorno.getVariable(this.id)?.setValor(valor.valor);
            }
        }
        
        if (Array.isArray(this.id) && Array.isArray(this.valor) && (this.id.length === this.valor.length)) {
            let listaValores: TipoRetorno[] = this.valor;
            for (let i = 0; i < this.id.length; i++) {
                
                if (listaValores[i].tipo === entorno.getVariable(this.id[i])?.tipo) {
                    entorno.getVariable(this.id[i])?.setValor(listaValores[i].valor);
                }
            }
        }
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("ASIGNACION");
        if (typeof this.id === 'string') {
            nodo.pushHijo(new Nodo(this.id));
        } else {
            for (let i = 0; i < this.id.length; i++) {
                nodo.pushHijo(new Nodo(this.id[i]));
            }
        }
        nodo.pushHijo(this.valor.ast());
        return nodo;
    }
}
