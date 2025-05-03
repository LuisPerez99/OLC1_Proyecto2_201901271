import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";

export class Detener extends Instruccion {
    constructor(linea: number, columna: number) {
        super(linea, columna, TipoInstruccion.DETENER);
    }
    public ejecutar(entorno: Entorno): TipoRetorno {
        return { valor: "Detenido", tipo: Tipo.NULL };
    }

    public ast(): Nodo {
        const nodo = new Nodo("DETENER");
        nodo.pushHijo(new Nodo("DETENER"));
        return nodo;
    }
}
