import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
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
                const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoLocal);
                if (resultado !== undefined) {
                    if (resultado.valor === "Detenido") {
                        return { valor: "Detenido", tipo: Tipo.CADENA };
                    }
                    if (resultado.valor === TipoInstruccion.CONTINUAR) {
                        console.log("Se ha continuado la ejecución");
                        break;
                    }
                    if (resultado.valor === TipoInstruccion.RETORNO) {
                        return resultado;
                    }
                }
            }
        }
    }
}
