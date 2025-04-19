import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";

export class Detener extends Instruccion {
    constructor(linea: number, columna: number) {
        super(linea, columna, TipoInstruccion.DETENER);
    }
    public ejecutar(entorno: Entorno): TipoRetorno {
        console.log("Se ha detenido la ejecución");
        return { valor: "Detenido", tipo: Tipo.CADENA };
    }
}
