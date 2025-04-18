import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";
import { Declaracion } from "./Declaracion";
import { Simbolo } from "../entorno/Simbolo";

export class Para extends Instruccion {
    constructor(linea: number, columna: number, private valInicial: Instruccion, private valFinal: Expresion, private incremento: Expresion, private instrucciones: Instruccion[]) {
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
        console.log(`valor inicial: ${JSON.stringify(valInicial)}`);

        if (valInicial) {
            const valFinal: TipoRetorno = this.valFinal.ejecutar(entornoLocal);
            const incremento: TipoRetorno = this.incremento.ejecutar(entornoLocal);
            let valor: number = valInicial.valor;
            let valorFinal: number = valFinal.valor;
            let incrementoValor: number = incremento.valor;
            let tipo: Tipo = valFinal.tipo;
            
            console.log(`valor final: ${JSON.stringify(valFinal)}`);
            console.log(`incremento: ${JSON.stringify(incremento)}`);
            if (tipo === Tipo.ENTERO) {
                while (valor <= valorFinal) {
                    for (const instruccion of this.instrucciones) {
                        const resultado: any = instruccion.ejecutar(entornoLocal);
                    }
                    valor += incrementoValor;
                    entornoLocal.setVariable(id, valor, Tipo.ENTERO);
                    console.log(`valor incrementado: ${valor}`);
                }
            }
        }
    }
}
