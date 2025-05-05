import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoRetorno } from "../../utilidades/Tipo";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { salidasConsola } from "../../utilidades/Salida";
import { Nodo } from "../../utilidades/Nodo";
import { Funcion } from "./Funcion";
import { Procedimiento } from "./Procedimiento";

export class Ejecutar extends Instruccion {
    constructor(linea: number, columna: number, private idObjeto: string, private id: string, private parametros: any[] | any) {
        super(linea, columna, TipoInstruccion.EJECUTAR);
    }

    public ejecutar(entorno: Entorno) {
        const funcion: any = entorno.getFuncion(this.id);
        
        if (funcion) {
            console.log('-----------------------------------------------------');
            console.log('Funcion a ejecutar: ', funcion?.id);
            console.log('------------------------------------------------------');
            if (funcion.getTipoInstruccion() === TipoInstruccion.FUNCION) {
                const entornoFuncion: Entorno = funcion.getEntornoFuncion();
                if (funcion.getParametros()) {
                    this.saveParams(entornoFuncion, funcion);
                    console.log('Parametros de la funcion: ', entornoFuncion.listaId);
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

            if (funcion.getTipoInstruccion() === TipoInstruccion.PROCEDIMIENTO) {
                const entornoFuncion: Entorno = funcion.getEntornoProcedimiento();
                if (funcion.getParametros()) {
                    this.saveParams(entornoFuncion, funcion);
                    console.log('------------------------------------------------------');
                    console.log('Parametros de la funcion: ', entornoFuncion.listaId);
                    console.log('------------------------------------------------------');
                }
                
                for (const instruccion of funcion.getInstrucciones()) {
                    try {
                        console.log('------------------------------------------------------');
                        console.log('Tipo de instruccion: ', instruccion.tipoInstruccion);
                        console.log('------------------------------------------------------');
                        instruccion.ejecutar(entornoFuncion);
                    } catch (error) {
                        if (error instanceof Error) {
                            salidasConsola.push(`Error: ${error.message}`);
                        } else {
                            salidasConsola.push(`Error: ${error}`);
                        }
                    }
                }
            }
        } else {
            const objeto = entorno.getObjeto(this.idObjeto);
            if (objeto) {
                const funcion = (objeto as any)?.getEntornoObjeto()?.getFuncion(this.id);
                if (funcion) {
                    console.log('-----------------------------------------------------');
                    console.log('Funcion a ejecutar: ', funcion?.id);
                    console.log('------------------------------------------------------');
                    if (funcion.getTipoInstruccion() === TipoInstruccion.METODO_OBJ) {
                        const entornoFuncion: Entorno = funcion.getEntornoMetodo();
                        if (funcion.getParametros()) {
                            console.log('params: ', this.parametros.length, ' - ', this.parametros);
                            this.saveParams(entornoFuncion, funcion);
                            console.log('------------------------------------------------------');
                            console.log('Parametros de la funcion: ', entornoFuncion.listaId);
                            console.log('------------------------------------------------------');
                        }

                        for (const instruccion of funcion.getInstrucciones()) {
                            try {
                                console.log('------------------------------------------------------');
                                console.log('Tipo de instruccion: ', instruccion.tipoInstruccion);
                                console.log('------------------------------------------------------');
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

    saveParams(entorno: Entorno, funcion: Funcion | Procedimiento) {
        console.log("saveparams")
        if (funcion.getParametros().length > 1) {
            for (let i = 0; i < funcion.getParametros().length; i++) {
                const parametro = funcion.getParametros()[i];
                const valorParametro: TipoRetorno = this.parametros[i].ejecutar(entorno);
                if (valorParametro.tipo === parametro.tipo) {
                    entorno.guardarVariable(parametro.id, valorParametro.valor, valorParametro.tipo, funcion.linea, funcion.columna);
                    console.log('Valor del parametro: ', entorno.getVariable(parametro.id));
                } else {
                    salidasConsola.push(`Error: El tipo de dato del parametro ${parametro.id} no es valido`);
                    return;
                }
            }
        } else {
            const parametro = funcion.getParametros()[0];
            const valorParametro: TipoRetorno = this.parametros.ejecutar(entorno);
            if (valorParametro.tipo === parametro.tipo) {
                entorno.guardarVariable(parametro.id, valorParametro.valor, valorParametro.tipo, funcion.linea, funcion.columna);
                console.log('Valor del parametro: ', entorno.getVariable(parametro.id));
            } else {
                salidasConsola.push(`Error: El tipo de dato del parametro ${parametro.id} no es valido`);
                return;
            }
        }
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("EJECUTAR");
        const idNodo: Nodo = new Nodo(this.id);
        const idObjetoNodo: Nodo = new Nodo(this.idObjeto);
        nodo.pushHijo(idNodo);
        nodo.pushHijo(idObjetoNodo);
        if (this.parametros) {
            const parametrosNodo: Nodo = new Nodo("PARAMETROS");
            for (const parametro of this.parametros) {
                parametrosNodo.pushHijo(parametro.ast());
            }
            nodo.pushHijo(parametrosNodo);
        }
        return nodo;
    }
}