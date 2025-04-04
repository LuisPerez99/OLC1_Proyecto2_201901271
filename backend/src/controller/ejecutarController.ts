import { Request, Response } from "express";
import { Entorno } from "../interprete/clases/entorno/Entorno";
import { getSalida, limpiarSalidas, getErrores } from "../interprete/utilidades/Salida";

export const ejecutar = async (req: Request, res: Response) => {
    const parser = require("../interprete/parser/Parser");
    const { entrada } = req.body;
    console.log(entrada);

    try {
        limpiarSalidas();

        let instrucciones = parser.parse(entrada);
        const global: Entorno = new Entorno(null, "global");

        for (let instruccion of instrucciones) {
            instruccion.ejecutar(global);
        }
        var salida: string = getSalida();
        console.log("Salida:", salida);
        res.send({ salida: entrada });
    } catch (error) {
        console.error("Error al ejecutar el código:", error);
        res.status(500).send({ error: "Error al ejecutar el código" });
    }
};