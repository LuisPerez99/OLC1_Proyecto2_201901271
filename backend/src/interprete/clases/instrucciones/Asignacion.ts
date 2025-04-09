import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Primitivo } from "../expresiones/Primitivo";
import { Lista } from "../expresiones/Lista";
import { Expresion } from "../abstractas/Expresion";

export class Asignacion extends Instruccion {
    constructor(linea: number, columna: number, private id: string | string[], private valor: Expresion) {
        super(linea, columna, TipoInstruccion.ASIGNACION);
    }

    public ejecutar(entorno: Entorno): any {
        if (typeof this.id === 'string') {
            const valor: TipoRetorno = this.valor.ejecutar(entorno);
            console.log(`Var: ${this.id} - Valor: ${valor}`);
            entorno.getVariable(this.id)?.setValor(valor.valor);
            console.log(`Se asignó el valor ${valor.valor} a la variable ${this.id}`);
        } else if (Array.isArray(this.id)) {
            const listaValores: TipoRetorno[] = [];
            
            // for (const exp of this.valor.lista) {
            //     const valor: TipoRetorno = exp.ejecutar(entorno);
            //     listaValores.push(valor);
            // }

            // for (let i = 0; i < this.id.length; i++) {
            //     entorno.guardarVariable(this.id[i], listaValores[i].valor, listaValores[i].tipo, this.linea, this.columna);
            // }
        }
    }
}
