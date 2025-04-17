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
        console.log(`Instrucciones: ${instrucciones}`);
        if (this.condicion !== undefined) {
            const condicion = this.condicion.ejecutar(entorno);
            console.log(`Condicion: ${condicion.valor} tipo: ${condicion.tipo}`);
            if (condicion.valor) {
                for (const instruccion of instrucciones) {
                    console.log(`Ejecutando instrucción: ${instruccion}`);
                    instruccion.ejecutar(entornoLocal);
                }
            } else {
                if (this.delocontrario !== null) {
                    const instruccionesDelocontrario = Array.isArray(this.delocontrario) ? this.delocontrario : [this.delocontrario];
                    for (const instruccion of instruccionesDelocontrario) {
                        console.log(`Ejecutando instrucción de lo contrario: ${instruccion}`);
                        instruccion.ejecutar(entornoLocal);
                    }
                }
            }
        }
    }
}
