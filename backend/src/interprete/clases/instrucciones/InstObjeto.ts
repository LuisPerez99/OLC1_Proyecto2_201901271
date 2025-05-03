import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { salidasConsola } from "../../utilidades/Salida";
import { Objeto } from "./Objeto";
import { Simbolo } from "../entorno/Simbolo";
import { Nodo } from "../../utilidades/Nodo";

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

    public ast(): Nodo {
        const nodo: Nodo = new Nodo("INSTRUCCION_OBJETO");
        const idObjeto: Nodo = new Nodo("ID_OBJETO", this.idObjeto);
        const id: Nodo = new Nodo("ID", this.id);
        nodo.pushHijo(idObjeto);
        nodo.pushHijo(id);
        if (this.parametros) {
            const parametros: Nodo = new Nodo("PARAMETROS");
            for (let i = 0; i < this.parametros.length; i++) {
                const param: Nodo = new Nodo("PARAMETRO", this.parametros[i]);
                parametros.pushHijo(param);
            }
            nodo.pushHijo(parametros);
        }
        return nodo;
    }
}
