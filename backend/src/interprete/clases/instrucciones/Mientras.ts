import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoRetorno } from "../../utilidades/Tipo";
import { Expresion } from "../abstractas/Expresion";

export class Mientras extends Instruccion {
    constructor(linea: number, columna: number, private condicion: Expresion, private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.MIENTRAS);
    }

    public ejecutar(entorno: Entorno) {
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');

        while (true) {
            const condicionResultado: TipoRetorno = this.condicion.ejecutar(entornoLocal);

            if (!condicionResultado.valor) {
                break;
            }

            for (const instruccion of this.instrucciones) {
                if (instruccion.tipoInstruccion === TipoInstruccion.DETENER) {
                    console.log("Se ha detenido la ejecución");
                    break;
                }
                if (instruccion.tipoInstruccion === TipoInstruccion.CONTINUAR) {
                    continue;
                }
                if (instruccion.tipoInstruccion === TipoInstruccion.RETORNO) {
                    return instruccion.ejecutar(entornoLocal);
                }
                instruccion.ejecutar(entornoLocal);
            }
        }
    }
}
