import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";

export class Repetir extends Instruccion {
    constructor(linea: number, columna: number, private condicion: Expresion, private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.REPETIR);
    }

    public ejecutar(entorno: Entorno) {
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');
    
        while (true) {
            for (const instruccion of this.instrucciones) {
                instruccion.ejecutar(entornoLocal);
            }

            const condicionResultado: TipoRetorno = this.condicion.ejecutar(entornoLocal);
            if (condicionResultado.valor) {
                break;
            }
        }
    }
}
