import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";

export class Continuar extends Instruccion {
    constructor(linea: number, columna: number) {
        super(linea, columna, TipoInstruccion.CONTINUAR);
    }
    public ejecutar(entorno: Entorno): TipoRetorno {
        console.log("Se ha continuado la ejecución");
        return { valor: "Continuar", tipo: Tipo.CADENA };
    }
}