import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Expresion } from "../abstractas/Expresion";

export class DecLista extends Instruccion {
    constructor(linea: number,columna: number,public dimensiones: Expresion, public tipo: Tipo,public id: string,private expresiones: Expresion | null
    ) {
        super(linea, columna, TipoInstruccion.DEC_LISTA);
    }

    public ejecutar(entorno: Entorno): any {
        const dimensiones: TipoRetorno = this.dimensiones.ejecutar(entorno);
        const lista: any | [][] | [][][] = [];
        
        if (this.expresiones !== null && Array.isArray(this.expresiones)) {
            if (dimensiones.valor === 1) {
                for (let i = 0; i < this.expresiones.length; i++) {
                    const valor: TipoRetorno = this.expresiones[i].ejecutar(entorno);
                    lista.push(valor);
                }
            }
            if (dimensiones.valor === 2) {
                for (let i = 0; i < this.expresiones.length; i++) {
                    const subLista: TipoRetorno[] = [];
                    for (let j = 0; j < this.expresiones[i].length; j++) {
                        const valor: TipoRetorno = this.expresiones[i][j].ejecutar(entorno);
                        subLista.push(valor);
                    }
                    lista.push(subLista);
                }
            }
            if (dimensiones.valor === 3) {
                for (let i = 0; i < this.expresiones.length; i++) {
                    const subLista: TipoRetorno[][] = [];
                    for (let j = 0; j < this.expresiones[i].length; j++) {
                        const subSubLista: TipoRetorno[] = [];
                        for (let k = 0; k < this.expresiones[i][j].length; k++) {
                            const valor: TipoRetorno = this.expresiones[i][j][k].ejecutar(entorno);
                            subSubLista.push(valor);
                        }
                        subLista.push(subSubLista);
                    }
                    lista.push(subLista);
                }
            }
        }
        entorno.guardarVariable(this.id, lista, this.tipo);
        if (dimensiones.valor == 2) {
            const lista: TipoRetorno[][] = entorno.getVariable(this.id)?.getValor();
            console.log(`contenido de la lista ${this.id}:`, JSON.stringify(lista));
        } else if (dimensiones.valor === 3) {
            const lista: TipoRetorno[][][] = entorno.getVariable(this.id)?.getValor();
            console.log(`contenido de la lista ${this.id}:`, JSON.stringify(lista));
        } else {
            console.log(`contenido de la lista ${this.id}:`, entorno.getVariable(this.id)?.getValor());
        }
    }
}
