import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";
import { Nodo } from "../../utilidades/Nodo";

export class Repetir extends Instruccion {
    constructor(linea: number, columna: number, private condicion: Expresion, private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.REPETIR);
    }

    public ejecutar(entorno: Entorno) {
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');
    
        while (true) {
            for (const instruccion of this.instrucciones) {
                try {
                    const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                    if (resultado !== undefined) {
                        if (resultado.valor === "Detenido") {
                            return resultado;
                        }
                        if (resultado.valor === 'Continuar') {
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

            const condicionResultado: TipoRetorno = this.condicion.ejecutar(entornoLocal);
            if (condicionResultado.valor) {
                break;
            }
        }
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("Repetir");
        const condicionNodo: Nodo = this.condicion.ast();
        const instruccionesNodo: Nodo = new Nodo("Instrucciones");
        for (const instruccion of this.instrucciones) {
            instruccionesNodo.pushHijo(instruccion.ast());
        }
        nodo.pushHijo(condicionNodo);
        nodo.pushHijo(instruccionesNodo);
        return nodo;
    }
}
