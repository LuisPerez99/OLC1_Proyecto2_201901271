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
        console.log('tipo:', this.tipo);
        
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
        entorno.guardarVariable(this.id, lista, this.tipo, this.linea, this.columna);
        if (dimensiones.valor == 2) {
            const lista: TipoRetorno[][] = entorno.getVariable(this.id)?.getValor();
            for (let i = 0; i < lista.length; i++) {
                for (let j = 0; j < lista[i].length; j++) {
                    console.log(`contenido de la lista ${this.id}[${i}][${j}]:`, lista[i][j].valor);
                }
            }
        }else if (dimensiones.valor === 3) {
            const lista: TipoRetorno[][][] = entorno.getVariable(this.id)?.getValor();
            for (let i = 0; i < lista.length; i++) {
                for (let j = 0; j < lista[i].length; j++) {
                    for (let k = 0; k < lista[i][j].length; k++) {
                        console.log(`contenido de la lista ${this.id}[${i}][${j}][${k}]:`, lista[i][j][k].valor);
                    }
                }
            }
        } else {
            console.log(`contenido de la lista ${this.id}:`, entorno.getVariable(this.id)?.getValor());
        }
    }
}
