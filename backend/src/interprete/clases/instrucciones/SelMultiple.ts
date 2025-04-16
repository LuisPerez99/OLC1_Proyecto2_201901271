import { Instruccion } from "../abstractas/Instruccion";
import { Expresion } from "../abstractas/Expresion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";

export class SelMultiple extends Instruccion {
    constructor(
        linea: number, 
        columna: number, 
        private valor: Expresion,
        private casos: any | [],
        private delocontrario: Instruccion | null = null    
    ) {
        super(linea, columna, TipoInstruccion.SEL_MULTIPLE);
    }

    public ejecutar(entorno: Entorno) {
        console.log(`Valor: ${this.valor.ejecutar(entorno).valor}`);
        for (const caso of this.casos) {
            console.log(`Caso: ${caso.condicion.valor}`);
            console.log(`Instrucciones: ${caso.instrucciones[0].ejecutar(entorno)}`);
        }
            
        console.log(`De lo contrario: ${this.delocontrario}`);
    }
}
