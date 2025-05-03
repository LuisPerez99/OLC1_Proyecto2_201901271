import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { Nodo } from "../../utilidades/Nodo";

export class Procedimiento extends Instruccion {
    constructor(linea: number, columna: number, private id: string, private parametros: any[], private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.PROCEDIMIENTO);
    }

    private entornoProcedimiento: Entorno | null = null;

    public ejecutar(entorno: Entorno) {
        this.entornoProcedimiento = new Entorno(entorno, 'Procedimiento ' + this.id);

        entorno.guardarFuncion(this.id, this);
    }
    public getId(): string {
        return this.id;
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
    public setId(id: string) {
        this.id = id;
    }
    public getTipoInstruccion(): TipoInstruccion {
        return this.tipoInstruccion;
    }
    public setTipoInstruccion(tipoInstruccion: TipoInstruccion) {
        this.tipoInstruccion = tipoInstruccion;
    }
    public getEntornoProcedimiento(): Entorno | null {
        return this.entornoProcedimiento;
    }
    public setEntornoProcedimiento(entornoProcedimiento: Entorno | null) {
        this.entornoProcedimiento = entornoProcedimiento;
    }
    public ast(): Nodo {
        const nodo = new Nodo('PROCEDIMIENTO');
        nodo.pushHijo(new Nodo(this.id));

        if (this.parametros.length > 0) {
            const parametrosNodo = new Nodo('PARAMETROS');
            for (const parametro of this.parametros) {
                parametrosNodo.pushHijo(parametro.ast());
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
