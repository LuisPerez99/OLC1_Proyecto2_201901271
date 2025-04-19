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
                    const resultado: any = instruccion.ejecutar(entornoLocal);
                    console.log(`Resultado instruccion: ${resultado}`);
                    if (resultado !== undefined) {
                        if (resultado.tipoInstruccion === TipoInstruccion.DETENER) {
                            console.log(`Tipo instruccion: ${resultado.tipoInstruccion} - ${resultado.valor}`);
                            console.log("Se ha detenido la ejecución");
                            return { valor: "Detenido", tipo: TipoInstruccion.DETENER };
                        }
                        if (resultado.tipoInstruccion === TipoInstruccion.CONTINUAR) {
                            console.log("Se ha continuado la ejecución");
                            break;
                        }
                        if (resultado.tipoInstruccion === TipoInstruccion.RETORNO) {
                            return resultado;
                        }
                    }
                }
            } else {
                if (this.delocontrario !== null) {
                    const instruccionesDelocontrario = Array.isArray(this.delocontrario) ? this.delocontrario : [this.delocontrario];
                    for (const instruccion of instruccionesDelocontrario) {
                        const resultado: any = instruccion.ejecutar(entornoLocal);
                        console.log(`Resultado instruccion: ${JSON.stringify(resultado)}`);
                        if (resultado !== undefined) {
                            if (resultado.tipoInstruccion === TipoInstruccion.DETENER) {
                                console.log(`Tipo instruccion: ${resultado.tipoInstruccion} - ${resultado.valor}`);
                                console.log("Se ha detenido la ejecución");
                                return { valor: "Detenido", tipo: TipoInstruccion.DETENER };
                            }
                            if (resultado.tipoInstruccion === TipoInstruccion.CONTINUAR) {
                                console.log("Se ha continuado la ejecución");
                                break;
                            }
                            if (resultado.tipoInstruccion === TipoInstruccion.RETORNO) {
                                return resultado;
                            }
                        }
                    }
                }
            }
        }
    }
}
