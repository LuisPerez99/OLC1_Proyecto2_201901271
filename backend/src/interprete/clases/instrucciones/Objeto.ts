import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { salidasConsola } from "../../utilidades/Salida";
import { Nodo } from "../../utilidades/Nodo";

export class Objeto extends Instruccion {
    constructor(linea: number, columna: number, private id: string, private atributos: Instruccion[]) {
        super(linea, columna, TipoInstruccion.OBJETO);
    }

    private entornoObjeto: Entorno | null = null;

    public ejecutar(entorno: Entorno) {
        this.entornoObjeto = new Entorno(entorno, 'Objeto ' + this.id);

        for (const atributo of this.atributos) {
            try {
                atributo.ejecutar(this.entornoObjeto);
            }
            catch (error) {
                if (error instanceof Error) {
                    salidasConsola.push(`Error: ${error.message}`);
                } else {
                    salidasConsola.push(`Error: ${error}`);
                }
            }
        }
        console.log('Entorno objeto: ', this.entornoObjeto);
        entorno.guardarObjeto(this.id, this);
    }
    public getId(): string {
        return this.id;
    }
    public getAtributos(): Instruccion[] {
        return this.atributos;
    }
    public setAtributos(atributos: Instruccion[]) {
        this.atributos = atributos;
    }
    public setId(id: string) {
        this.id = id;
    }
    public getTipoInstruccion(): TipoInstruccion {
        return this.tipoInstruccion;
    }
    public setTipoInstruccion(tipoInstruccion: TipoInstruccion) {
        this.tipoInstruccion = tipoInstruccion;
    }
    public getEntornoObjeto(): Entorno | null {
        return this.entornoObjeto;
    }
    public setEntornoObjeto(entornoObjeto: Entorno | null) {
        this.entornoObjeto = entornoObjeto;
    }
    public ast(): Nodo {
        const nodo = new Nodo('Objeto');
        const nodoId = new Nodo(this.id);
        nodoId.setPadre(nodo);
        nodo.pushHijo(nodoId);

        for (const atributo of this.atributos) {
            const nodoAtributo = atributo.ast();
            nodoAtributo.setPadre(nodo);
            nodo.pushHijo(nodoAtributo);
        }
        return nodo;
    }
}
