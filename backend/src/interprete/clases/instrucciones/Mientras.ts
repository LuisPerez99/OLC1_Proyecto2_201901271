import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Expresion } from "../abstractas/Expresion";
import { Nodo } from "../../utilidades/Nodo";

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
                try {
                    const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                    if (resultado !== undefined) {
                        if (resultado.valor === "Detenido") {
                            return resultado;
                        }
                        if (resultado.valor === 'Continuar') {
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
        }
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("MIENTRAS");
        const nodoCondicion: Nodo = new Nodo("CONDICION");
        const nodoInstrucciones: Nodo = new Nodo("INSTRUCCIONES");

        nodoCondicion.pushHijo(this.condicion.ast());
        for (const instruccion of this.instrucciones) {
            nodoInstrucciones.pushHijo(instruccion.ast());
        }

        nodo.pushHijo(nodoCondicion);
        nodo.pushHijo(nodoInstrucciones);

        return nodo;
    }
}
