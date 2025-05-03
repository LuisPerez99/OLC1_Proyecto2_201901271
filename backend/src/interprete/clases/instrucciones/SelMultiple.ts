import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { TipoRetorno } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";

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

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("SEL MULTIPLE");
        const valorNodo: Nodo = new Nodo("VALOR");
        valorNodo.setPadre(nodo);
        nodo.pushHijo(valorNodo);
        nodo.pushHijo(this.valor.ast());
        
        for (const caso of this.casos) {
            const casoNodo: Nodo = new Nodo("CASO");
            casoNodo.setPadre(nodo);
            nodo.pushHijo(casoNodo);
            if (caso.condicion) {
                const condicionNodo: Nodo = new Nodo("CONDICION");
                condicionNodo.setPadre(casoNodo);
                casoNodo.pushHijo(condicionNodo);
                casoNodo.pushHijo(caso.condicion.ast());
            }
            for (const instruccion of caso.instrucciones) {
                casoNodo.pushHijo(instruccion.ast());
            }
        }
        return nodo;
    }
}
