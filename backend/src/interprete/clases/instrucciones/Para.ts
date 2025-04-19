import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";
import { Simbolo } from "../entorno/Simbolo";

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
            let tipo: Tipo = valFinal.tipo;

            if (this.inc) {
                this.incrementar(tipo, valor, valorFinal, entornoLocal, id);
            }

            if (!this.inc) {
                this.decrementar(tipo, valor, valorFinal, entornoLocal, id);
            }
        }
    }

    incrementar(tipo: Tipo, valor: number, valorFinal: number, entorno: Entorno, id: string) {
        if (tipo === Tipo.ENTERO && this.inc) {
            while (valor <= valorFinal) {
                console.log("Valor: ", valor);
                for (const instruccion of this.instrucciones) {
                    const resultado: TipoRetorno | undefined = instruccion.ejecutar(entorno);
                    if (resultado !== undefined) {
                        console.log("Resultado: ", resultado);
                        if (resultado.valor === 'Detenido') {
                            return { valor: "Detenido", tipo: Tipo.CADENA };
                        }
                        if (resultado.valor === 'Continuar') {
                            console.log("Se ha continuado la ejecución");
                            this.incremento.ejecutar(entorno);
                            valor = entorno.getVariable(id)?.valor;
                            entorno.setVariable(id, valor, Tipo.ENTERO);
                            console.log("Valor incrementado: ", valor);
                            break;
                        }
                        if (resultado.valor === 'Retorno') {
                            return resultado;
                        }
                    }
                }
                this.incremento.ejecutar(entorno);
                valor = entorno.getVariable(id)?.valor;
                entorno.setVariable(id, valor, Tipo.ENTERO);
            }
        }
    }

    decrementar(tipo: Tipo, valor: number, valorFinal: number, entorno: Entorno, id: string) {
        if (tipo === Tipo.ENTERO && !this.inc) {
            while (valor >= valorFinal) {
                for (const instruccion of this.instrucciones) {
                    const resultado: TipoRetorno | undefined = instruccion.ejecutar(entorno);
                    if (resultado !== undefined) {
                        if (resultado.valor === 'Detenido') {
                            return { valor: "Detenido", tipo: Tipo.CADENA };
                        }
                        if (resultado.valor === 'Continuar') {
                            console.log("Se ha continuado la ejecución");
                            this.incremento.ejecutar(entorno);
                            valor = entorno.getVariable(id)?.valor;
                            entorno.setVariable(id, valor, Tipo.ENTERO);
                            break;
                        }
                        if (resultado.valor === 'Retorno') {
                            return resultado;
                        }
                    }
                }
                this.incremento.ejecutar(entorno);
                valor = entorno.getVariable(id)?.valor;
                entorno.setVariable(id, valor, Tipo.ENTERO);
            }
        }
    }

}
