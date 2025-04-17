import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Entorno } from "../entorno/Entorno";
import { Expresion } from "../abstractas/Expresion";
import { Declaracion } from "./Declaracion";

export class Para extends Instruccion {
    constructor(linea: number, columna: number, private valInicial: any, private valFinal: Expresion, private incremento: Expresion, private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.PARA);
    }

    public ejecutar(entorno: Entorno) {
        const entornoLocal: Entorno = new Entorno(entorno, 'Local');
        const decInicial: Instruccion = new Declaracion(this.linea, this.columna, this.valInicial.id, this.valInicial.tipo, this.valInicial.valor);
        this.valInicial.ejecutar(entornoLocal);
        console.log(`valor inicial: ${entornoLocal.getVariable}`);

    }
}
