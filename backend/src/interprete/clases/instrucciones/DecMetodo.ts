import { Instruccion } from "../abstractas/Instruccion";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Entorno } from "../entorno/Entorno";

export class DecMetodo extends Instruccion {
    constructor(linea: number, columna: number, private idObjeto: string, private id: string, private parametros: any[], private instrucciones: Instruccion[]) {
        super(linea, columna, TipoInstruccion.METODO_OBJ);
    }

    private entornoMetodo: Entorno | null = null;

    public ejecutar(entorno: Entorno) {
        this.entornoMetodo = new Entorno(entorno, 'Procedimiento ' + this.id);

        const objeto = entorno.getObjeto(this.idObjeto);
        const entornoObjeto = (objeto as any)?.getEntornoObjeto();
        console.log('Entorno objeto: ', entornoObjeto);

        entornoObjeto?.guardarFuncion(this.id, this);
        console.log('Guardando metodo ' + this.id + ' en el objeto ' + this.idObjeto);
        console.log('Metodo guardado: ', entornoObjeto.getFuncion(this.id));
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
    public getEntornoMetodo(): Entorno | null {
        return this.entornoMetodo;
    }
    public setEntornoMetodo(entornoMetodo: Entorno | null) {
        this.entornoMetodo = entornoMetodo;
    }
}
