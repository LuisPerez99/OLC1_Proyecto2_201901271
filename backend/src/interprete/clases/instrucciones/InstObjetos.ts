import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../abstractas/TipoInstruccion";
import { TipoRetorno } from "../abstractas/TipoRetorno";
import { SalidaConsola } from "../entorno/SalidaConsola";
import { DecObjeto } from "./Objeto";

export class InstObjetos extends Instruccion {
    constructor(linea: number, columna: number, private idObjeto: string, private id: string, private parametros: any[] | any) {
        super(linea, columna, TipoInstruccion.INST_OBJETO);
    }

    public ejecutar(entorno: Entorno) {
        const objeto: DecObjeto | null = entorno.getObjeto(this.idObjeto);
        if (objeto) {
            if (objeto.entornoObjeto)
    }
}
