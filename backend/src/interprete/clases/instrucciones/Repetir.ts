import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";

export class Repetir extends Instruccion {
    constructor(linea: number, columna: number, private condicion: Expresion, private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.REPETIR);
    }

    public ejecutar(entorno: Entorno) {
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');
    
        while (true) {
            for (const instruccion of this.instrucciones) {
                const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                if (resultado !== undefined) {
                    if (resultado.valor === "Detenido") {
                        return { valor: "Detenido", tipo: Tipo.CADENA };
                    }
                    if (resultado.valor === 'Continuar') {
                        console.log("Se ha continuado la ejecución");
                        break;
                    }
                    if (resultado.valor === 'Retorno') {
                        return resultado;
                    }
                }
            }

            const condicionResultado: TipoRetorno = this.condicion.ejecutar(entornoLocal);
            if (condicionResultado.valor) {
                break;
            }
        }
    }
}
