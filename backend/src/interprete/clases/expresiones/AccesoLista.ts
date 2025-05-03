import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Nodo } from "../../utilidades/Nodo";

export class AccesoLista extends Expresion {
    constructor(linea: number, columna: number, public id: string, public indice: Expresion) {
        super(linea, columna, TipoExpresion.LISTA);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const lista: TipoRetorno | null = entorno.getLista(this.id);
        if (lista === null) {
            throw new Error(`Error: La lista ${this.id} no existe.`);
        }

        if (Array.isArray(this.indice)) {
            if (this.indice.length === 1) {
                const valor: TipoRetorno = this.indice[0].ejecutar(entorno);
                if (valor.tipo === Tipo.ENTERO) {
                    const index: number = valor.valor;
                    if (index < 0 || index >= lista.valor.length) {
                        throw new Error(`Error: El índice ${index} está fuera de rango.`);
                    }
                    console.log(`Valor: ${lista.valor[index].valor}`);
                    return { valor: lista.valor[index].valor, tipo: lista.tipo };
                } else {
                    throw new Error(`Error: El índice debe ser un número.`);
                }
            }
            if (this.indice.length === 2) {
                const valor1: TipoRetorno = this.indice[0].ejecutar(entorno);
                const valor2: TipoRetorno = this.indice[1].ejecutar(entorno);
                if (valor1.tipo === Tipo.ENTERO && valor2.tipo === Tipo.ENTERO) {
                    const index1: number = valor1.valor;
                    const index2: number = valor2.valor;
                    if (index1 < 0 || index1 >= lista.valor.length || index2 < 0 || index2 >= lista.valor[index1].length) {
                        throw new Error(`Error: El índice ${index1}, ${index2} está fuera de rango.`);
                    }
                    console.log(`Valor: ${lista.valor[index1][index2].valor}`);
                    return { valor: lista.valor[index1][index2].valor, tipo: lista.tipo };
                } else {
                    throw new Error(`Error: Los índices deben ser números.`);
                }
            }
            if (this.indice.length === 3) {
                const valor1: TipoRetorno = this.indice[0].ejecutar(entorno);
                const valor2: TipoRetorno = this.indice[1].ejecutar(entorno);
                const valor3: TipoRetorno = this.indice[2].ejecutar(entorno);
                if (valor1.tipo === Tipo.ENTERO && valor2.tipo === Tipo.ENTERO && valor3.tipo === Tipo.ENTERO) {
                    const index1: number = valor1.valor;
                    const index2: number = valor2.valor;
                    const index3: number = valor3.valor;
                    if (index1 < 0 || index1 >= lista.valor.length || index2 < 0 || index2 >= lista.valor[index1].length || index3 < 0 || index3 >= lista.valor[index1][index2].length) {
                        throw new Error(`Error: El índice ${index1}, ${index2}, ${index3} está fuera de rango.`);
                    }
                    console.log(`Valor: ${lista.valor[index1][index2][index3].valor}`);
                    return { valor: lista.valor[index1][index2][index3].valor, tipo: lista.tipo };
                } else {
                    throw new Error(`Error: Los índices deben ser números.`);
                }
            }
            return { valor: 'null', tipo: Tipo.NULL };
        }
        return { valor: 'null', tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("AccesoLista");
        const idNodo: Nodo = new Nodo(this.id);
        const indiceNodo: Nodo = this.indice.ast();
        nodo.pushHijo(idNodo);
        nodo.pushHijo(indiceNodo);
        return nodo;
    }
}
