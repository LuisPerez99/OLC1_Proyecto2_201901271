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
            if (valor.tipo === entorno.getVariable(this.id)?.tipo) {
                entorno.getVariable(this.id)?.setValor(valor.valor);
                console.log(`Valor asignado a ${this.id}: ${entorno.getVariable(this.id)?.valor}`);
            }
        }
        
        if (Array.isArray(this.id) && Array.isArray(this.valor) && (this.id.length === this.valor.length)) {
            let listaValores: TipoRetorno[] = this.valor;

            for (let i = 0; i < this.id.length; i++) {
                if (listaValores[i].tipo === entorno.getVariable(this.id[i])?.tipo) {
                    entorno.getVariable(this.id[i])?.setValor(listaValores[i].valor);
                }
                console.log(`Valor asignado a ${this.id[i]}: ${entorno.getVariable(this.id[i])?.valor}`);
            }
        }
    }
}
