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
                entorno.guardarVariable(this.id, valor.valor, this.tipo, this.linea, this.columna);
            } else {
                
            }
        }
    }
}
