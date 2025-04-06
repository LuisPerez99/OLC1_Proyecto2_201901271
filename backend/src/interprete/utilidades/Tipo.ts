export enum Tipo {
    ENTERO,
    DECIMAL,
    CADENA,
    BOOLEANO,
    CARACTER,
    NULL,
    LISTA
}

export type TipoRetorno = {
    valor: any;
    tipo: Tipo;
}
