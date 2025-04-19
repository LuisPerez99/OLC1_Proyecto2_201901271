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
                        const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                        if (resultado !== undefined) {
                            if (resultado.valor === "Detenido") {
                                return { valor: "Detenido", tipo: TipoInstruccion.DETENER };
                            }
                            if (resultado.valor === "Continuar") {
                                console.log("Se ha continuado la ejecución");
                                break;
                            }
                            if (resultado.valor === "Retorno") {
                                return resultado;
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
