import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoExpresion } from "../../utilidades/TipoExpresion";

export class AccesoLista extends Expresion {
    constructor(linea: number, columna: number, public id: string, public indice: Expresion) {
        super(linea, columna, TipoExpresion.LISTA);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const lista: TipoRetorno | null = entorno.getLista(this.id);
        console.log(`Acceso a la lista ${this.id}:`, lista);
        console.log(`Acceso a la lista ${this.id} con indice:`, this.indice);
        if (lista === null) {
            throw new Error(`Error: La lista ${this.id} no existe.`);
        }

        const indiceValor: TipoRetorno = this.indice.ejecutar(entorno);
        if (indiceValor.tipo !== Tipo.ENTERO) {
            throw new Error(`Error: El índice de la lista ${this.id} debe ser un número.`);
        }

        const valor: any = lista.valor[indiceValor.valor];
        return { valor: valor.valor, tipo: lista.tipo };
    }
}
