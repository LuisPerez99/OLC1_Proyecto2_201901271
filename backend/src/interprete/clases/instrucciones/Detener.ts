import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";

export class Detener extends Instruccion {
    constructor(linea: number, columna: number) {
        super(linea, columna, TipoInstruccion.DETENER);
    }
    public ejecutar(entorno: Entorno): any {
        console.log("Se ha detenido la ejecución");
        console.log({valor: "Detenido", tipo: TipoInstruccion.DETENER});
        return { valor: "Detenido", tipo: TipoInstruccion.DETENER };
    }
}
