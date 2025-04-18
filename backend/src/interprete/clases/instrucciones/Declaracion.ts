import { Expresion } from "../abstractas/Expresion";
import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";

export class Declaracion extends Instruccion {
    constructor(linea: number, columna: number, private id: string | string[], private tipo: Tipo | Tipo[], private valor: Expresion | null) {
        super(linea, columna, TipoInstruccion.DECLARACION);
    }

    public ejecutar(entorno: Entorno): any {
        if (typeof this.id === 'string' && typeof this.tipo === 'number' && this.valor) {
            const valor: TipoRetorno = this.valor?.ejecutar(entorno);
            if (valor.tipo === this.tipo) {
                console.log(valor.valor);
                console.log(valor.tipo);
                console.log(entorno.nombre);
                entorno.guardarVariable(this.id, valor.valor, this.tipo);
                console.log(entorno.getVariable(this.id)?.id);
            } else {
                
            }
        }

        if (Array.isArray(this.id) && Array.isArray(this.valor) && typeof this.tipo === 'number' && this.valor) {
            let listaValores: TipoRetorno[] = this.valor;
            if (this.id.length === listaValores.length) {
                for (let i = 0; i < this.id.length; i++) {
                    if (listaValores[i].tipo === this.tipo) {
                        entorno.guardarVariable(this.id[i], listaValores[i].valor, this.tipo);
                    }
                }
            }
        }
    }
}
