import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";

export class Continuar extends Instruccion {
    constructor(linea: number, columna: number) {
        super(linea, columna, TipoInstruccion.CONTINUAR);
    }
    public ejecutar(entorno: Entorno): TipoRetorno {
        return { valor: "Continuar", tipo: Tipo.NULL };
    }
    public ast(): Nodo {
        const nodo = new Nodo("CONTINUAR");
        nodo.pushHijo(new Nodo("CONTINUAR"));
        return nodo;
    }
}