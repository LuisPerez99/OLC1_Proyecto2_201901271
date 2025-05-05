import { Simbolo } from "./Simbolo";
import { Tipo } from "../../utilidades/Tipo";
import { salidasConsola } from "../../utilidades/Salida";
import { Funcion } from "../instrucciones/Funcion";
import { Objeto } from "../instrucciones/Objeto";
import { Procedimiento } from "../instrucciones/Procedimiento";
import { InstObjeto } from "../instrucciones/InstObjeto";
import { tablaSimbolos } from "./Tabla";
import { SimboloTabla } from "./SimboloTabla";
import { Metodo } from "../instrucciones/Metodo";

export class Entorno {
    public listaId: Map<string, Simbolo> = new Map<string, Simbolo>();
    public listas: Map<string, any> = new Map<string, Simbolo>();
    public listaFunciones: Map<string, Funcion | Procedimiento | Metodo> = new Map<string, Funcion | Procedimiento>();
    public listaObjetos: Map<string, Objeto> = new Map<string, Objeto>();
    public instanciasObjetos: Map<string, InstObjeto> = new Map<string, InstObjeto>();

    constructor(private anterior: Entorno | null, public nombre: string) {}

    public guardarVariable(id: string, valor: any, tipo: Tipo, linea: number, columna: number) {
        let entorno: Entorno = this;
        if (!entorno.listaId.has(id)) {
            entorno.listaId.set(id, new Simbolo(valor, id, tipo));
            tablaSimbolos.push(new SimboloTabla(linea, columna, true, true, valor, tipo, id, entorno.nombre));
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

    public guardarLista(id: string, lista: any, tipo: Tipo) {
        let entorno: Entorno = this;
        if (!entorno.listas.has(id)) {
            entorno.listas.set(id, new Simbolo(lista, id, tipo));
        }
    }

    public getLista(id: string): Simbolo | null {
        let entorno: Entorno | null = this;
        while (entorno != null) {
            if (entorno.listas.has(id)) {
                return entorno.listas.get(id)!;
            }
            entorno = entorno.anterior;
        }
        return null;
    }

    public setLista(id: string, lista: any, tipo: Tipo) {
        let entorno: Entorno | null = this;
        while (entorno != null) {
            if (entorno.listas.has(id)) {
                const simbolo: Simbolo | undefined = entorno.listas.get(id);
                if (simbolo) {
                    simbolo.valor = lista;
                    simbolo.tipo = tipo;
                    return;
                }
            }
            entorno = entorno.anterior;
        }
    }

    public guardarFuncion(id: string, funcion: Funcion | Procedimiento | Metodo) {
        let entorno: Entorno = this;
        
        if (!entorno.listaFunciones.has(id)) {
            entorno.listaFunciones.set(id, funcion);
            if (funcion instanceof Funcion) {
                tablaSimbolos.push(new SimboloTabla(funcion.linea, funcion.columna, false, false, 'Funcion', funcion.getTipo(), id, entorno.nombre));
            }
            if (funcion instanceof Procedimiento) {
                tablaSimbolos.push(new SimboloTabla(funcion.linea, funcion.columna, false, false, 'Procedimiento', Tipo.NULL, id, entorno.nombre));
            }
            if (funcion instanceof Metodo) {
                tablaSimbolos.push(new SimboloTabla(funcion.linea, funcion.columna, false, false, 'Metodo', Tipo.NULL, id, entorno.nombre));
            }
        }
    }

    public getFuncion(id: string): Funcion | Procedimiento | Metodo | null {
        let entorno: Entorno | null = this;
        while (entorno != null) {
            if (entorno.listaFunciones.has(id)) {
                return entorno.listaFunciones.get(id)!;
            }
            entorno = entorno.anterior;
        }
        return null;
    }

    public guardarObjeto(id: string, objeto: Objeto) {
        let entorno: Entorno = this;
        if (!entorno.listaObjetos.has(id)) {
            entorno.listaObjetos.set(id, objeto);
        }
    }

    public getObjeto(id: string): Objeto | null {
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
