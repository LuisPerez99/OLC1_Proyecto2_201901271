import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { TipoRetorno } from "../../utilidades/Tipo";

export class SelMultiple extends Instruccion {
    constructor(
        linea: number, 
        columna: number, 
        private valor: Expresion,
        private casos: any | []  
    ) {
        super(linea, columna, TipoInstruccion.SEL_MULTIPLE);
    }

    public ejecutar(entorno: Entorno) {
        const valor: TipoRetorno = this.valor.ejecutar(entorno);
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');

        for (const caso of this.casos) {
            if (caso.condicion) {
                const condicion: TipoRetorno = caso.condicion.ejecutar(entorno);
                
                if (condicion.valor === valor.valor) {
                    for (const instruccion of caso.instrucciones) {
                        try {
                            const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                            if (resultado !== undefined) {
                                if (resultado.valor === "Detenido") {
                                    return resultado;
                                }
                                if (resultado.valor === "Continuar") {
                                    console.log("Se ha continuado la ejecución");
                                    continue;
                                }
                                return resultado;
                            }
                        } catch (error) {
                            if (error instanceof Error) {
                                console.error(`Error: ${error.message}`);
                            } else {
                                console.error(`Error: ${error}`);
                            }
                        }
                    }
                    return;
                }
                continue;
            }
            for (const instruccion of caso.instrucciones) {
                instruccion.ejecutar(entornoLocal);
            }
        }
    }
}
