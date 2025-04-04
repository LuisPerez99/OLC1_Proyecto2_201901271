export enum Tipo {
    ENTERO,
    DECIMAL,
    CADENA,
    BOOLEANO,
    CARACTER,
    NULL,
}

export type TipoRetorno = {
    valor: any;
    tipo: Tipo;
}
