import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Nodo } from "../../utilidades/Nodo";

export class Logica extends Expresion {
    private tipo: Tipo = Tipo.NULL;
    constructor(linea: number, columna: number, public exp1: Expresion, public operador: string, public exp2: Expresion) {
        super(linea, columna, TipoExpresion.LOGICO);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        switch (this.operador) {
            case '&&':
                return this.and(entorno);
            case '||':
                return this.or(entorno);
            case '!':
                return this.not(entorno);
            default:
                throw new Error(`Error: Operador '${this.operador}' no reconocido.`);
        }
    }

    and(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor && valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    or(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor || valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    not(entorno: Entorno): TipoRetorno {
        const valor: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor.tipo === Tipo.BOOLEANO) {
            return { valor: !valor.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo = new Nodo('LOGICA');
        if (this.exp1) {
            const nodoExp1 = this.exp1.ast();
            nodo.pushHijo(nodoExp1);
        }
        const nodoOperador = new Nodo(this.operador);
        const nodoExp2 = this.exp2.ast();

        nodo.pushHijo(nodoOperador);
        nodo.pushHijo(nodoExp2);

        return nodo;
    }
}


