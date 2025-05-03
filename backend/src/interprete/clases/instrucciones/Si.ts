import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";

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
                    const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                    if (resultado !== undefined) {
                        if (resultado.valor === 'Detenido') {
                            return resultado
                        }
                        if (resultado.valor === 'Continuar') {
                            console.log("Se ha continuado la ejecución");
                            return resultado;
                        }
                        return resultado;
                    }
                }
            } else {
                if (this.delocontrario !== null) {
                    const instruccionesDelocontrario = Array.isArray(this.delocontrario) ? this.delocontrario : [this.delocontrario];
                    for (const instruccion of instruccionesDelocontrario) {
                        try {
                            const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                            if (resultado !== undefined) {
                                if (resultado.valor === "Detenido") {
                                    return resultado
                                }
                                if (resultado.valor === "Continuar") {
                                    console.log("Se ha continuado la ejecución");
                                    return resultado;
                                }
                                return resultado;
                            }
                        } catch (error) {
                            if (error instanceof Error) {
                                console.log(`Error: ${error.message}`);
                            } else {
                                console.log(`Error: ${error}`);
                            }
                        }
                    }
                }
            }
        }
    }

    public ast(): Nodo {
        const nodoSi: Nodo = new Nodo("Si");
        const nodoCondicion: Nodo = new Nodo("Condicion", this.condicion.ast());
        const nodoInstrucciones: Nodo = new Nodo("Instrucciones");
        const nodoDelocontrario: Nodo = new Nodo("Delocontrario");

        if (this.delocontrario !== null) {
            nodoDelocontrario.pushHijo(this.delocontrario.ast());
        }

        for (const instruccion of (Array.isArray(this.instrucciones) ? this.instrucciones : [this.instrucciones])) {
            nodoInstrucciones.pushHijo(instruccion.ast());
        }

        nodoSi.pushHijo(nodoCondicion);
        nodoSi.pushHijo(nodoInstrucciones);
        nodoSi.pushHijo(nodoDelocontrario);

        return nodoSi;
    }
}
