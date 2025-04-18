import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";
import { Declaracion } from "./Declaracion";

export class Para extends Instruccion {
    constructor(linea: number, columna: number, private valInicial: Instruccion, private valFinal: Expresion, private incremento: Expresion, private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.PARA);
    }

    public ejecutar(entorno: Entorno) {
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');
        console.log(`valInicial: ${JSON.stringify(this.valInicial)}`);
        this.valInicial.ejecutar(entornoLocal);
        console.log(`valor inicial: ${entorno}`);
    }
}
