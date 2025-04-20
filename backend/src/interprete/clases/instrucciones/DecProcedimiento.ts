import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo } from "../../utilidades/Tipo";

export class DecProcedimiento extends Instruccion {
    constructor(linea: number, columna: number, private id: string, private parametros: any[], private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.PROCEDIMIENTO);
    }

    private entornoProcedimiento: Entorno | null = null;

    public ejecutar(entorno: Entorno) {
        this.entornoProcedimiento = new Entorno(entorno, 'Procedimiento ' + this.id);
        if (this.parametros) {
            for (const parametro of this.parametros) {
                parametro.ejecutar(this.entornoProcedimiento);
            }
        }
        entorno.guardarFuncion(this.id, this);
        console.log('Procedimento en el entorno: ', entorno.getFuncion(this.id));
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
}
