import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";

export class Si extends Instruccion {
    constructor(
        linea: number,
        columna: number,
        private condicion: Expresion,
        private instrucciones: Instruccion | Instruccion[],
        private delocontrario: Instruccion | null = null
    ) {
        super(linea, columna, TipoInstruccion.SI)
    }

    public ejecutar(entorno: Entorno) {
        const instrucciones: Instruccion | Instruccion[] = Array.isArray(this.instrucciones) ? this.instrucciones : [this.instrucciones];
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');

        if (this.condicion !== undefined) {
            const condicion = this.condicion.ejecutar(entorno);
            if (condicion.valor && condicion.valor !== "NULL") {
                for (const instruccion of instrucciones) {
                    console.log("Instrucción: ", instruccion.tipoInstruccion);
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
            } else {
                if (this.delocontrario !== null) {
                    const instruccionesDelocontrario = Array.isArray(this.delocontrario) ? this.delocontrario : [this.delocontrario];
                    for (const instruccion of instruccionesDelocontrario) {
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
    }
}
