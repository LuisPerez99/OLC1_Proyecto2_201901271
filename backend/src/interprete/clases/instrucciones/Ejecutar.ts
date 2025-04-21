import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { salidasConsola } from "../../utilidades/Salida";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Expresion } from "../abstractas/Expresion";

export class Ejecutar extends Instruccion {
    constructor(linea: number, columna: number, private id: string, private parametros: any[]) {
        super(linea, columna, TipoInstruccion.EJECUTAR);
    }

    public ejecutar(entorno: Entorno) {
        const funcion: any = entorno.getFuncion(this.id);
        console.log('-----------------------------------------------------');
        console.log('Funcion a ejecutar: ', funcion?.id);
        console.log('------------------------------------------------------');

        if (funcion) {
            if (funcion.getTipoInstruccion() === TipoInstruccion.FUNCION) {
                const entornoFuncion: Entorno = funcion.getEntornoFuncion();
                if (entornoFuncion) {
                    for (let i = 0; i < funcion.getParametros().length; i++) {
                        const parametro = funcion.getParametros()[i];
                        const valorParametro: TipoRetorno = this.parametros[i].ejecutar(entorno);
                        if (valorParametro.tipo === parametro.tipo) {
                            entornoFuncion.guardarVariable(parametro.id, valorParametro.valor, valorParametro.tipo);
                        } else {
                            salidasConsola.push(`Error: El tipo de dato del parametro ${parametro.id} no es valido`);
                            return;
                        }
                        console.log('Parametro guardado:', parametro.id, '\ncon valor:', entornoFuncion.getVariable(parametro.id)?.getValor(), '\ncon tipo:', entornoFuncion.getVariable(parametro.id)?.tipo);
                    }

                    for (const instruccion of funcion.getInstrucciones()) {
                        try {
                            console.log('Tipo de instruccion: ', instruccion.tipoInstruccion);
                            const resultado: TipoRetorno | undefined = instruccion.ejecutar(entornoFuncion);
                            if (resultado !== undefined) {
                                console.log("Resultado de la instrucción en la funcion:", resultado);
                                return resultado;
                            }
                        } catch (error) {
                            if (error instanceof Error) {
                                salidasConsola.push(`Error: ${error.message}`);
                            } else {
                                salidasConsola.push(`Error: ${error}`);
                            }
                        }
                    }
                }
            }
        }
    }
}