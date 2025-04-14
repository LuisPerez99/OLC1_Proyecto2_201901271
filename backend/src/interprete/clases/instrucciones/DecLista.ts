import { Instruccion } from "../abstractas/Instruccion";
import { Entorno } from "../entorno/Entorno";
import { Tipo, TipoRetorno } from "../../utilidades/Tipo";
import { TipoInstruccion } from "../../utilidades/TipoInstruccion";
import { Expresion } from "../abstractas/Expresion";

export class DecLista extends Instruccion {
    constructor(linea: number,columna: number,public dimensiones: number, public tipo: Tipo,public id: string,private expresiones: Expresion | null
    ) {
        super(linea, columna, TipoInstruccion.DEC_LISTA);
    }

    public ejecutar(entorno: Entorno): any {
        const valor: TipoRetorno | undefined = this.expresiones?.ejecutar(entorno);
        if (valor && valor.tipo === this.tipo) {
            const lista: TipoRetorno[] = [];
            for (let i = 0; i < this.dimensiones; i++) {
                lista.push(valor);
            }
            entorno.guardarVariable(this.id, lista, this.tipo, this.linea, this.columna);
        }
    }
}
