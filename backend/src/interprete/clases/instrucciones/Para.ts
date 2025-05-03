import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";
import { Simbolo } from "../entorno/Simbolo";
import { Nodo } from "../../utilidades/Nodo";

export class Para extends Instruccion {
    constructor(linea: number, columna: number, private valInicial: Instruccion, private valFinal: Expresion, private incremento: Instruccion, private inc: boolean, private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.PARA);
    }

    public ejecutar(entorno: Entorno) {
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');
        this.valInicial.ejecutar(entornoLocal);
        let id: string = '';
        
        if ('id' in this.valInicial) {
            id = this.valInicial.id as string;
        }
        
        const valInicial: Simbolo | null = entornoLocal.getVariable(id);
        
        if (valInicial) {
            const valFinal: TipoRetorno = this.valFinal.ejecutar(entornoLocal);
            let valor: number = valInicial.valor;
            let valorFinal: number = valFinal.valor;

            if (this.inc) {
                this.incrementar(valor, valorFinal, entornoLocal, id);
            }

            if (!this.inc) {
                this.decrementar(valor, valorFinal, entornoLocal, id);
            }
        }
    }

    incrementar( valor: number, valorFinal: number, entorno: Entorno, id: string) {
        console.log('valor inicial: ', valor);
        console.log('valor final: ', valorFinal);
        console.log('id: ', id);
        for (let i = valor; i <= valorFinal; i++) {
            for (const instruccion of this.instrucciones) {
                try {
                    const resultado: TipoRetorno | undefined = instruccion.ejecutar(entorno);
                    if (resultado !== undefined) {
                        if (resultado.valor === 'Detenido') {
                            return resultado;
                        }
                        if (resultado.valor === 'Continuar') {
                            this.incremento.ejecutar(entorno);
                            valor = entorno.getVariable(id)?.valor;
                            entorno.setVariable(id, valor, Tipo.ENTERO);
                            console.log("Valor incrementado: ", valor);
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
            this.incremento.ejecutar(entorno);
            valor = entorno.getVariable(id)?.valor;
            entorno.setVariable(id, valor, Tipo.ENTERO);
        }
    }

    decrementar(valor: number, valorFinal: number, entorno: Entorno, id: string) {
        for (let i = valor; i >= valorFinal; i--) {
            for (const instruccion of this.instrucciones) {
                try {
                    const resultado: TipoRetorno | undefined = instruccion.ejecutar(entorno);
                    if (resultado !== undefined) {
                        if (resultado.valor === 'Detenido') {
                            return resultado;
                        }
                        if (resultado.valor === 'Continuar') {
                            console.log("Se ha continuado la ejecución");
                            this.incremento.ejecutar(entorno);
                            valor = entorno.getVariable(id)?.valor;
                            entorno.setVariable(id, valor, Tipo.ENTERO);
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
            this.incremento.ejecutar(entorno);
            valor = entorno.getVariable(id)?.valor;
            entorno.setVariable(id, valor, Tipo.ENTERO);
        }
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo('INSTRUCCION');
        const nodoPara: Nodo = new Nodo('PARA');
        const nodoValInicial: Nodo = new Nodo('VALOR INICIAL');
        const nodoValFinal: Nodo = new Nodo('VALOR FINAL');
        const nodoIncremento: Nodo = new Nodo('INCREMENTO');
        const nodoInstrucciones: Nodo = new Nodo('INSTRUCCIONES');

        nodoPara.pushHijo(nodoValInicial);
        nodoPara.pushHijo(nodoValFinal);
        nodoPara.pushHijo(nodoIncremento);
        nodoPara.pushHijo(nodoInstrucciones);

        nodo.pushHijo(nodoPara);

        return nodo;
    }
}
