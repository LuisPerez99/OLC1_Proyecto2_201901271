import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { salidasConsola } from "../../utilidades/Salida";
import { Objeto } from "./Objeto";

export class InstObjeto extends Instruccion {
    constructor(linea: number, columna: number, private idObjeto: string, private id: string, private parametros: any[] | any) {
        super(linea, columna, TipoInstruccion.INST_OBJETO);
    }

    public ejecutar(entorno: Entorno) {
        const objeto: Objeto | null = entorno.getObjeto(this.idObjeto);
        if (objeto) {
            const entornoObjeto: Entorno | null = objeto.getEntornoObjeto();
            if (entornoObjeto) {
                const keys: MapIterator<string> = entornoObjeto.listaId.keys();
                for (const key of keys) {
                }
                console.log(entornoObjeto.listaId.keys());
            }
        } else {
            salidasConsola.push(`Error: El objeto ${this.idObjeto} no existe.`);
        }
        return undefined;
    }
}
