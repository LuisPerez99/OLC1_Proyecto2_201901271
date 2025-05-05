import { Request, Response } from 'express';
import { tablaSimbolos } from '../interprete/clases/entorno/Tabla';

export const getSimbolos = async (req: Request, res: Response) => {
    try {
        const simbolos = tablaSimbolos.simbolos;
        console.log(simbolos);
        res.status(200).json({ simbolos: simbolos });
    } catch (error) {
        console.error('Error al obtener los símbolos:', error);
        res.status(500).json({ error: 'Error al obtener los símbolos' });
    }
}

