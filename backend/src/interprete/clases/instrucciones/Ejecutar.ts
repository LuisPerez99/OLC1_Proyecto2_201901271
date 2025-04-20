import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";

export class Ejecutar extends Instruccion {
    constructor(linea: number, columna: number, private id: string, private parametros: any[]) {
        super(linea, columna, TipoInstruccion.EJECUTAR);
    }

    public ejecutar(entorno: Entorno) {
        const funcion: any = entorno.getFuncion(this.id);
        console.log('-----------------------------------------------------');
        console.log('Funcion a ejecutar: ', funcion?.id);
        if (this.parametros) {
            console.log('Parametros a ejecutar: ', this.parametros);
        }
        console.log('------------------------------------------------------');

        if (funcion) {
            if (funcion.getTipoInstruccion() === TipoInstruccion.FUNCION) {
                const entornoFuncion: Entorno = funcion.getEntornoFuncion();
                if (entornoFuncion) {
                    for (let i = 0; i < this.parametros.length; i++) {
                        const parametro = this.parametros[i];
                        const simboloParametro = entornoFuncion.getVariable(parametro.id);
                        if (simboloParametro) {
                            simboloParametro.valor = parametro.valor;
                            simboloParametro.tipo = parametro.tipo;
                        }
                    }
                }
            }
        }

    }
}