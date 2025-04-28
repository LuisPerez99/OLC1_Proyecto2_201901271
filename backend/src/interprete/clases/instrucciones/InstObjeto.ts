import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { salidasConsola } from "../../utilidades/Salida";
import { Objeto } from "./Objeto";
import { Simbolo } from "../entorno/Simbolo";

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
                    let i = 0;
                    const valor = entornoObjeto.getVariable(key);
                    console.log(entornoObjeto.listaId.get(key));
                    if (valor) {
                        if (valor.tipo === this.parametros[i].tipo) {
                            entornoObjeto.getVariable(key)?.setValor(this.parametros[i].valor);
                        }
                    }
                    i++;
                }
            }
        } else {
            salidasConsola.push(`Error: El objeto ${this.idObjeto} no existe.`);
        }
        return undefined;
    }
}
