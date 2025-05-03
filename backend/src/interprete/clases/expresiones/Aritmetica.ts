import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoExpresion } from "../../utilidades/TipoExpresion";
import {
    suma,
    resta,
    multiplicacion,
    division,
    potencia,
    modulo } from "../../utilidades/OperacionDominante";
import { Nodo } from "../../utilidades/Nodo";

export class Aritmetica extends Expresion {
    private tipo: Tipo = Tipo.NULL;
    constructor(linea: number, columna: number, public exp1: Expresion, public signo: string, public exp2: Expresion) {
        super(linea, columna, TipoExpresion.ARITMETICO);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        switch(this.signo) {
            case '+':
                return this.suma(entorno);
            case '-':
                if (this.exp1 !== undefined) {
                    return this.resta(entorno);
                }
                return this.negUnaria(entorno);
            case '*':
                return this.multiplicacion(entorno);
            case '/':
                return this.division(entorno);
            case '^':
                return this.potencia(entorno);
            case '%':
                return this.modulo(entorno);
            default:
                throw new Error(`Error: Operador '${this.signo}' no reconocido.`);
        }
    }

    suma (entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = suma[valor1.tipo][valor2.tipo];

        if (this.tipo !== Tipo.NULL) {
            if (this.tipo === Tipo.ENTERO) {
                return {valor: Number(valor1.valor) + Number(valor2.valor), tipo: this.tipo};
            }
            if (this.tipo === Tipo.DECIMAL) {
                return {valor: Number(valor1.valor) + Number(valor2.valor), tipo: this.tipo};
            }
            if (this.tipo === Tipo.CADENA) {
                return {valor: String(valor1.valor) + String(valor2.valor), tipo: this.tipo};
            }
        }
        return {valor: valor1.valor && valor2.valor, tipo: this.tipo};
    }

    resta (entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = resta[valor1.tipo][valor2.tipo];

        if (this.tipo !== Tipo.NULL) {
            if (this.tipo === Tipo.ENTERO) {
                return {valor: Number(valor1.valor) - Number(valor2.valor), tipo: this.tipo};
            }
            if (this.tipo === Tipo.DECIMAL) {
                return {valor: Number(valor1.valor) - Number(valor2.valor), tipo: this.tipo};
            }
        }
        return {valor: valor1.valor && valor2.valor, tipo: this.tipo};
    }

    multiplicacion (entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = multiplicacion[valor1.tipo][valor2.tipo];

        if (this.tipo !== Tipo.NULL) {
            if (this.tipo === Tipo.ENTERO) {
                return {valor: Number(valor1.valor) * Number(valor2.valor), tipo: this.tipo};
            }
            if (this.tipo === Tipo.DECIMAL) {
                return {valor: Number(valor1.valor) * Number(valor2.valor), tipo: this.tipo};
            }
        }
        return {valor: valor1.valor && valor2.valor, tipo: this.tipo};
    }

    division (entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = division[valor1.tipo][valor2.tipo];

        if (this.tipo !== Tipo.NULL) {
            if (this.tipo === Tipo.ENTERO) {
                return {valor: Number(valor1.valor) / Number(valor2.valor), tipo: this.tipo};
            }
            if (this.tipo === Tipo.DECIMAL) {
                return {valor: Number(valor1.valor) / Number(valor2.valor), tipo: this.tipo};
            }
        }
        return {valor: valor1.valor && valor2.valor, tipo: this.tipo};
    }

    negUnaria (entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = valor1.tipo;

        if (this.tipo === Tipo.ENTERO || this.tipo === Tipo.DECIMAL) {
            return {valor: -Number(valor1.valor), tipo: this.tipo};
        }
        return {valor: 'NULL', tipo: Tipo.NULL};
    }

    potencia (entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = potencia[valor1.tipo][valor2.tipo];

        if (this.tipo !== Tipo.NULL) {
            if (this.tipo === Tipo.ENTERO) {
                return {valor: Math.pow(Number(valor1.valor), Number(valor2.valor)), tipo: this.tipo};
            }
            if (this.tipo === Tipo.DECIMAL) {
                return {valor: Math.pow(Number(valor1.valor), Number(valor2.valor)), tipo: this.tipo};
            }
        }
        return {valor: valor1.valor && valor2.valor, tipo: this.tipo};
    }

    modulo (entorno: Entorno): TipoRetorno {
        const valor1: TipoRetorno = this.exp1.ejecutar(entorno);
        const valor2: TipoRetorno = this.exp2.ejecutar(entorno);
        this.tipo = modulo[valor1.tipo][valor2.tipo];

        if (this.tipo !== Tipo.NULL) {
            if (this.tipo === Tipo.ENTERO) {
                return {valor: Number(valor1.valor) % Number(valor2.valor), tipo: this.tipo};
            }
            if (this.tipo === Tipo.DECIMAL) {
                return {valor: Number(valor1.valor) % Number(valor2.valor), tipo: this.tipo};
            }
        }
        return {valor: valor1.valor && valor2.valor, tipo: this.tipo};
    }

    public ast(): Nodo {
        const nodo: Nodo = new Nodo('ARITMETICA');
        const nodo1: Nodo = new Nodo('EXP1');
        const nodo2: Nodo = new Nodo('SIGNO');
        const nodo3: Nodo = new Nodo('EXP2');
        nodo1.pushHijo(this.exp1.ast());
        nodo2.pushHijo(new Nodo(this.signo));
        nodo3.pushHijo(this.exp2.ast());
        nodo.pushHijo(nodo1);
        nodo.pushHijo(nodo2);
        nodo.pushHijo(nodo3);
        return nodo;
    }
}
