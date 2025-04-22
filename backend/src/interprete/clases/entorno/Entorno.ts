import { Simbolo } from "./Simbolo";
import { Console } from "console";
import { Tipo } from "../../utilidades/Tipo";
import { salidasConsola } from "../../utilidades/Salida";
import { Instruccion } from "../abstractas/Instruccion";

export class Entorno {
    public listaId: Map<string, Simbolo> = new Map<string, Simbolo>();
    public listaFunciones: Map<string, Instruccion> = new Map<string, Instruccion>();
    public listaObjetos: Map<string, Instruccion> = new Map<string, Instruccion>();

    constructor(private anterior: Entorno | null, public nombre: string) {}

    public guardarVariable(id: string, valor: any, tipo: Tipo) {
        let entorno: Entorno = this;
        if (!entorno.listaId.has(id)) {
            entorno.listaId.set(id, new Simbolo(valor, id, tipo));
        }
    }

    public getVariable(id: string): Simbolo | null {
        let entorno: Entorno | null = this;
        
        while (entorno != null) {
            if (entorno.listaId.has(id)) {
                return entorno.listaId.get(id)!;
            }
            entorno = entorno.anterior;
        }
        return null;
    }

    public setVariable(id: string, valor: any, tipo: Tipo) {
        let entorno: Entorno | null = this;
        while (entorno != null) {
            if (entorno.listaId.has(id)) {
                const simbolo: Simbolo | undefined = entorno.listaId.get(id);
                if (simbolo) {
                    simbolo.valor = valor;
                    simbolo.tipo = tipo;
                    return;
                }
            }
            entorno = entorno.anterior;
        }
    }

    public guardarFuncion(id: string, funcion: Instruccion) {
        let entorno: Entorno = this;
        if (!entorno.listaFunciones.has(id)) {
            entorno.listaFunciones.set(id, funcion);
        }
    }

    public getFuncion(id: string): Instruccion | null {
        let entorno: Entorno | null = this;
        while (entorno != null) {
            if (entorno.listaFunciones.has(id)) {
                return entorno.listaFunciones.get(id)!;
            }
            entorno = entorno.anterior;
        }
        return null;
    }

    public guardarObjeto(id: string, objeto: Instruccion) {
        let entorno: Entorno = this;
        if (!entorno.listaObjetos.has(id)) {
            entorno.listaObjetos.set(id, objeto);
        }
    }

    public getObjeto(id: string): Instruccion | null {
        let entorno: Entorno | null = this;
        while (entorno != null) {
            if (entorno.listaObjetos.has(id)) {
                return entorno.listaObjetos.get(id)!;
            }
            entorno = entorno.anterior;
        }
        return null;
    }

    public setPrint(print: string) {
        salidasConsola.push(print);
    }
}
