import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo"
import { TipoExpresion } from "../../utilidades/TipoExpresion";

export class Incremento extends Expresion {
    constructor(linea: number, columna: number, public exp: Expresion) {
        super(linea, columna, TipoExpresion.PRIMITIVO);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const valor: TipoRetorno = this.exp.ejecutar(entorno);

        if (valor.tipo === Tipo.ENTERO || valor.tipo === Tipo.DECIMAL) {
            const nuevoValor = Number(valor.valor) + 1;
            return { valor: nuevoValor, tipo: valor.tipo };
        } else {
            throw new Error(`Error: No se puede incrementar el valor de tipo ${valor.tipo}`);
        }
    }
}
