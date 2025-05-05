import { Request, Response } from "express";
import { getErrores } from "../interprete/utilidades/Salida";

export const getErroresReporte = async (req: Request, res: Response) => {
    try {
        const errores = getErrores();
        console.log(errores);
        res.status(200).json({errores});
    } catch (error) {
        console.error("Error al obtener los errores:", error);
        res.status(500).json({ error: "Error al obtener los errores" });
    }
}
