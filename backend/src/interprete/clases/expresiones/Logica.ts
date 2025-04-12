import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";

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
            console.log('valor1:', valor1.valor);
            console.log('valor2:', valor2.valor);
            console.log('tipo:', this.tipo);
            console.log('and:', valor1.valor && valor2.valor);
            return { valor: valor1.valor && valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    or(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            console.log('valor1:', valor1.valor);
            console.log('valor2:', valor2.valor);
            console.log('tipo:', this.tipo);
            console.log('or:', valor1.valor || valor2.valor);
            return { valor: valor1.valor || valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    not(entorno: Entorno): TipoRetorno {
        const valor: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor.tipo === Tipo.BOOLEANO) {
            console.log('valor:', valor.valor);
            console.log('tipo:', this.tipo);
            console.log('not:', !valor.valor);
            return { valor: !valor.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }
}


