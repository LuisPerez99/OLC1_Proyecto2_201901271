import { Tipo } from "../../utilidades/Tipo";

export class Simbolo {
    constructor(public valor: any, public id: string, public tipo: Tipo) {
        this.id = id;
    }
}
