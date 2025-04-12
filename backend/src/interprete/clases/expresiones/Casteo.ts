import { Expresion } from "../abstractas/Expresion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { TipoExpresion } from "../../utilidades/TipoExpresion";

export class Casteo extends Expresion {
    constructor(linea: number, columna: number, public tipo: Tipo, public expresion: Expresion) {
        super(linea, columna, TipoExpresion.CASTEO);
    }

    public ejecutar(entorno: Entorno): TipoRetorno {
        const valor = this.expresion.ejecutar(entorno);

        if (valor.tipo === this.tipo) {
            console.log(`Casteo de ${Tipo[this.tipo]} a ${Tipo[this.tipo]} ${valor.valor}`);
            return valor;
        }

        if (this.tipo === Tipo.ENTERO && valor.tipo === Tipo.DECIMAL) {
            console.log(`Casteo de decimal a entero ${Math.trunc(valor.valor)}`);
            return { tipo: Tipo.ENTERO, valor: Math.trunc(valor.valor) };
        }

        if (this.tipo === Tipo.DECIMAL && valor.tipo === Tipo.ENTERO) {
            console.log(`Casteo de entero a decimal ${valor.valor * 1.0}`);
            return { tipo: Tipo.DECIMAL, valor: valor.valor * 1.0 };
        }

        if (this.tipo === Tipo.CADENA && valor.tipo === Tipo.ENTERO) {
            console.log(`Casteo de entero a cadena ${valor.valor.toString()}`);
            return { tipo: Tipo.CADENA, valor: valor.valor.toString() };
        }

        if (this.tipo === Tipo.CADENA && valor.tipo === Tipo.DECIMAL) {
            console.log(`Casteo de decimal a cadena ${valor.valor.toString()}`);
            return { tipo: Tipo.CADENA, valor: valor.valor.toString() };
        }

        if (this.tipo === Tipo.CARACTER && valor.tipo === Tipo.ENTERO) {
            console.log(`Casteo de entero a caracter ${String.fromCharCode(valor.valor)}`);
            return { tipo: Tipo.CARACTER, valor: String.fromCharCode(valor.valor) };
        }

        if (this.tipo === Tipo.ENTERO && valor.tipo === Tipo.CARACTER) {
            const caracter = String.fromCharCode(valor.valor);
            console.log(`Casteo de caracter a entero ${caracter.charCodeAt(0)}`);
            return { tipo: Tipo.ENTERO, valor: caracter.charCodeAt(0) };
        }

        if (this.tipo === Tipo.DECIMAL && valor.tipo === Tipo.CARACTER) {
            const caracter = String.fromCharCode(valor.valor);
            console.log(`Casteo de caracter a decimal ${caracter.charCodeAt(0) * 1.0}`);
            return { tipo: Tipo.DECIMAL, valor: caracter.charCodeAt(0) * 1.0 };
        }

        return { tipo: Tipo.NULL, valor: null };
    }
}
