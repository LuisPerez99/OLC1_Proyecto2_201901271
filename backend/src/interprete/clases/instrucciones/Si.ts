import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo } from "../../utilidades/Tipo";

export class Si extends Instruccion {
    constructor(linea: number, columna: number, private condicion: Expresion, private instrucciones: Instruccion | Instruccion[]) {
        super(linea, columna, TipoInstruccion.SI)
    }

    public ejecutar(entorno: Entorno) {
        const condicion = this.condicion.ejecutar(entorno);
        const instrucciones = Array.isArray(this.instrucciones) ? this.instrucciones : [this.instrucciones];
        console.log(`Condicion: ${condicion.valor} tipo: ${condicion.tipo}`);
        
        console.log(`Instrucciones: ${instrucciones.map(instruccion => instruccion.toString())}`);
        if (condicion.tipo === Tipo.BOOLEANO) {
            console.log(`Condicion: ${condicion.valor} tipo: ${condicion.tipo}`);
            if (condicion.valor) {
                for (const instruccion of instrucciones) {
                    instruccion.ejecutar(entorno);
                }
            }
        } else {
            throw new Error(`Error: La condición no es un booleano en la línea ${this.linea}, columna ${this.columna}`);
        }
    }
}
