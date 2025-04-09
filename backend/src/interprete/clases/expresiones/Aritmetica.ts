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
    modulo,
    negUnaria } from "../../utilidades/OperacionDominante";

export class Aritmetico extends Expresion {
    private tipo: Tipo = Tipo.NULL;
    constructor(linea: number, columna: number, public exp1: Expresion, public signo: string, public exp2: Expresion) {
        super(linea, columna, TipoExpresion.ARITMETICO);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        switch(this.signo) {
            case '+':
                return this.suma(entorno);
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
}