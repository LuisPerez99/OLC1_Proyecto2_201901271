import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import { Nodo } from "../../utilidades/Nodo";

export class Relacional extends Expresion {
    private tipo: Tipo = Tipo.NULL;
    constructor(linea: number, columna: number, public exp1: Expresion, public operador: string, public exp2: Expresion) {
        super(linea, columna, TipoExpresion.RELACIONAL);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        switch (this.operador) {
            case '==':
                return this.igual(entorno);
            case '!=':
                return this.diferente(entorno);
            case '<=':
                return this.menorIgual(entorno);
            case '>=':
                return this.mayorIgual(entorno);
            case '<':
                return this.menor(entorno);
            case '>':
                return this.mayor(entorno);
            default:
                throw new Error(`Error: Operador '${this.operador}' no reconocido.`);
        }
    }

    igual(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.ENTERO || valor1.tipo === Tipo.DECIMAL || valor1.tipo === Tipo.CARACTER) {
            if (valor2.tipo === Tipo.ENTERO || valor2.tipo === Tipo.DECIMAL || valor2.tipo === Tipo.CARACTER) {
                return { valor: valor1.valor === valor2.valor, tipo: this.tipo };
            }
        }

        if (valor1.tipo === Tipo.CADENA && valor2.tipo === Tipo.CADENA) {
            return { valor: valor1.valor.toString() === valor2.valor.toString(), tipo: this.tipo };
        }

        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor === valor2.valor, tipo: this.tipo };
        }

        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    diferente(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.ENTERO || valor1.tipo === Tipo.DECIMAL || valor1.tipo === Tipo.CARACTER) {
            if (valor2.tipo === Tipo.ENTERO || valor2.tipo === Tipo.DECIMAL || valor2.tipo === Tipo.CARACTER) {
                return { valor: valor1.valor !== valor2.valor, tipo: this.tipo };
            }
        }
        if (valor1.tipo === Tipo.CADENA && valor2.tipo === Tipo.CADENA) {
            return { valor: valor1.valor.toString() !== valor2.valor.toString(), tipo: this.tipo };
        }
        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor !== valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    menorIgual(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.ENTERO || valor1.tipo === Tipo.DECIMAL || valor1.tipo === Tipo.CARACTER) {
            if (valor2.tipo === Tipo.ENTERO || valor2.tipo === Tipo.DECIMAL || valor2.tipo === Tipo.CARACTER) {
                return { valor: valor1.valor <= valor2.valor, tipo: this.tipo };
            }
        }

        if (valor1.tipo === Tipo.CADENA && valor2.tipo === Tipo.CADENA) {
            return { valor: valor1.valor.toString() <= valor2.valor.toString(), tipo: this.tipo };
        }
        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor <= valor2.valor, tipo: this.tipo };
        }

        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    mayorIgual(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.ENTERO || valor1.tipo === Tipo.DECIMAL || valor1.tipo === Tipo.CARACTER) {
            if (valor2.tipo === Tipo.ENTERO || valor2.tipo === Tipo.DECIMAL || valor2.tipo === Tipo.CARACTER) {
                return { valor: valor1.valor >= valor2.valor, tipo: this.tipo };
            }
        }

        if (valor1.tipo === Tipo.CADENA && valor2.tipo === Tipo.CADENA) {
            return { valor: valor1.valor.toString() >= valor2.valor.toString(), tipo: this.tipo };
        }
        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor >= valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    mayor(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.ENTERO || valor1.tipo === Tipo.DECIMAL || valor1.tipo === Tipo.CARACTER) {
            if (valor2.tipo === Tipo.ENTERO || valor2.tipo === Tipo.DECIMAL || valor2.tipo === Tipo.CARACTER) {
                return { valor: valor1.valor > valor2.valor, tipo: this.tipo };
            }
        }

        if (valor1.tipo === Tipo.CADENA && valor2.tipo === Tipo.CADENA) {
            return { valor: valor1.valor.toString() > valor2.valor.toString(), tipo: this.tipo };
        }

        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor > valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    menor(entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = Tipo.BOOLEANO;

        if (valor1.tipo === Tipo.ENTERO || valor1.tipo === Tipo.DECIMAL || valor1.tipo === Tipo.CARACTER) {
            if (valor2.tipo === Tipo.ENTERO || valor2.tipo === Tipo.DECIMAL || valor2.tipo === Tipo.CARACTER) {
                return { valor: valor1.valor < valor2.valor, tipo: this.tipo };
            }
        }

        if (valor1.tipo === Tipo.CADENA && valor2.tipo === Tipo.CADENA) {
            return { valor: valor1.valor.toString() < valor2.valor.toString(), tipo: this.tipo };
        }

        if (valor1.tipo === Tipo.BOOLEANO && valor2.tipo === Tipo.BOOLEANO) {
            return { valor: valor1.valor < valor2.valor, tipo: this.tipo };
        }
        return { valor: 'NULL', tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo('Relacional');
        const nodoIzq: Nodo = this.exp1.ast();
        const nodoDer: Nodo = this.exp2.ast();
        nodo.pushHijo(nodoIzq);
        nodo.pushHijo(new Nodo(this.operador));
        nodo.pushHijo(nodoDer);
        return nodo;
    }
}
