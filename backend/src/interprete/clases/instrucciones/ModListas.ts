import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Expresion } from "../abstractas/Expresion";
import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";


export class ModListas extends Instruccion {
    constructor(linea: number, columna: number, public id: string, public indice: Expresion, public valor: any) {
        super(linea, columna, TipoInstruccion.MOD_LISTA);
    }

    public ejecutar(entorno: Entorno) {
        const lista: any = entorno.getLista(this.id);

        if (Array.isArray(this.indice) && lista) {
            if (this.indice.length === 1) {
                const valor: any = this.indice[0].ejecutar(entorno);
                if (valor.tipo === Tipo.ENTERO) {
                    const index: number = valor.valor;
                    if (index < 0 || index >= lista.valor.length) {
                        throw new Error(`Error: El índice ${index} está fuera de rango.`);
                    }
                    lista.valor[index] = this.valor;
                } else {
                    throw new Error(`Error: El índice debe ser un número.`);
                }
            }
            if (this.indice.length === 2) {
                const valor1: any = this.indice[0].ejecutar(entorno);
                const valor2: any = this.indice[1].ejecutar(entorno);
                if (valor1.tipo === Tipo.ENTERO && valor2.tipo === Tipo.ENTERO) {
                    const index1: number = valor1.valor;
                    const index2: number = valor2.valor;
                    if (index1 < 0 || index1 >= lista.valor.length || index2 < 0 || index2 >= lista.valor[index1].length) {
                        throw new Error(`Error: El índice ${index1}, ${index2} está fuera de rango.`);
                    }
                    lista.valor[index1][index2] = this.valor;
                } else {
                    throw new Error(`Error: Los índices deben ser números.`);
                }
            }
            if (this.indice.length === 3) {
                const valor1: any = this.indice[0].ejecutar(entorno);
                const valor2: any = this.indice[1].ejecutar(entorno);
                const valor3: any = this.indice[2].ejecutar(entorno);
                if (valor1.tipo === Tipo.ENTERO && valor2.tipo === Tipo.ENTERO && valor3.tipo === Tipo.ENTERO) {
                    const index1: number = valor1.valor;
                    const index2: number = valor2.valor;
                    const index3: number = valor3.valor;
                    if (index1 < 0 || index1 >= lista.valor.length || index2 < 0 || index2 >= lista.valor[index1].length || index3 < 0 || index3 >= lista.valor[index1][index2].length) {
                        throw new Error(`Error: El índice ${index1}, ${index2}, ${index3} está fuera de rango.`);
                    }
                    lista.valor[index1][index2][index3] = this.valor;
                } else {
                    throw new Error(`Error: Los índices deben ser números.`);
                }
            }
        }
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("MOD_LISTA");
        const idNodo: Nodo = new Nodo(this.id);
        const indiceNodo: Nodo = this.indice.ast();
        const valorNodo: Nodo = new Nodo(this.valor);
        nodo.pushHijo(idNodo);
        nodo.pushHijo(indiceNodo);
        nodo.pushHijo(valorNodo);
        return nodo;
    }
}
