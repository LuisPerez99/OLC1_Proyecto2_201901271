import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo } from "../../utilidades/Tipo";
import { Nodo } from "../../utilidades/Nodo";

export class Funcion extends Instruccion {
    constructor(linea: number, columna: number, private id: string, private tipo: Tipo, private parametros: any[], private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.FUNCION);
    }

    private entornoFuncion: Entorno | null = null;

    public ejecutar(entorno: Entorno) {
        this.entornoFuncion = new Entorno(entorno, 'Funcion ' + this.id);

        entorno.guardarFuncion(this.id, this);
    }

    public getId(): string {
        return this.id;
    }

    public getTipo(): Tipo {
        return this.tipo;
    }

    public getInstrucciones(): Instruccion[] {
        return this.instrucciones;
    }

    public getParametros(): any[] {
        return this.parametros;
    }

    public setParametros(parametros: any[]) {
        this.parametros = parametros;
    }

    public setInstrucciones(instrucciones: Instruccion[]) {
        this.instrucciones = instrucciones;
    }

    public setTipo(tipo: Tipo) {
        this.tipo = tipo;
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

    public getEntornoFuncion(): Entorno | null {
        return this.entornoFuncion;
    }

    public setEntornoFuncion(entornoFuncion: Entorno) {
        this.entornoFuncion = entornoFuncion;
    }

    public ast(): Nodo {
        const nodo = new Nodo('FUNCION');
        nodo.pushHijo(new Nodo(this.id));
        nodo.pushHijo(new Nodo(this.tipo.toString()));
        
        if (this.parametros.length > 0) {
            const parametrosNodo = new Nodo('PARAMETROS');
            for (const param of this.parametros) {
                parametrosNodo.pushHijo(param.ast());
            }
            nodo.pushHijo(parametrosNodo);
        }

        const instruccionesNodo = new Nodo('INSTRUCCIONES');
        for (const instruccion of this.instrucciones) {
            instruccionesNodo.pushHijo(instruccion.ast());
        }
        nodo.pushHijo(instruccionesNodo);
        return nodo;
    }
}
