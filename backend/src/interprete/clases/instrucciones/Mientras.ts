import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoRetorno } from "../../utilidades/Tipo";
import { Expresion } from "../abstractas/Expresion";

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
                const resultado: any = instruccion.ejecutar(entornoLocal);
                // console.log(`Resultado instruccion: ${resultado}`);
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
