import { Simbolo } from "./Simbolo";
import { Console } from "console";
import { Tipo } from "../../utilidades/Tipo";
import { salidasConsola } from "../../utilidades/Salida";

export class Entorno {
    public listaId: Map<string, Simbolo> = new Map<string, Simbolo>();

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

    public setPrint(print: string) {
        console.log('print:',print);
        salidasConsola.push(print);
    }
}
