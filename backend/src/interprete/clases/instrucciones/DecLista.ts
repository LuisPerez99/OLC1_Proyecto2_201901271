import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Expresion } from "../abstractas/Expresion";

export class DecLista extends Instruccion {
    constructor(linea: number,columna: number,public dimensiones: Expresion, public tipo: Tipo,public id: string,private expresiones: Expresion | null
    ) {
        super(linea, columna, TipoInstruccion.DEC_LISTA);
    }

    public ejecutar(entorno: Entorno): any {
        const dimensiones: TipoRetorno = this.dimensiones.ejecutar(entorno);
        const lista = new Map<string, TipoRetorno[]>();

        if (this.expresiones !== null && Array.isArray(this.expresiones)) {    
            for (let i = 0; i < dimensiones.valor; i++) {
                let valoresFila: TipoRetorno[] = []
                for (let j = 0; j < this.expresiones.length; j++) {
                    const valor: TipoRetorno = this.expresiones !== null ? this.expresiones[j].ejecutar(entorno) : { valor: null, tipo: this.tipo };
                    valoresFila.push(valor);
                }
                lista.set(i.toString(), valoresFila);
            }
        }
        entorno.guardarVariable(this.id, lista, this.tipo, this.linea, this.columna);
        console.log(`Lista ${this.id} creada con exito`);
        for (let i = 0; i < dimensiones.valor; i++) {
            console.log(`Fila ${i}: ${JSON.stringify(entorno.getVariable(this.id)?.valor.get(i.toString()))}`);
        }
    }
}
