export enum Tipo {
    ENTERO,
    DECIMAL,
    CADENA,
    BOOLEANO,
    CARACTER,
    NULO,
}

export type TipoRetorno = {
    valor: any;
    tipo: Tipo;
}
