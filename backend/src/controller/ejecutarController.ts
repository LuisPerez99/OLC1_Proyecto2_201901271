import { Request, Response } from "express";
import { Entorno } from "../interprete/clases/entorno/Entorno";
import { getErrores, getSalida, limpiarSalidas, salidasConsola } from "../interprete/utilidades/Salida";
import { Nodo } from "../interprete/utilidades/Nodo";

export const ejecutar = async (req: Request, res: Response) => {
    const parser = require("../interprete/parser/Parser");
    const { entrada } = req.body;
    var errores = getErrores();

    try {
        limpiarSalidas();

        let nodoInicial = new Nodo("INICIO");
        let instrucciones = parser.parse(entrada);
        const global: Entorno = new Entorno(null, "global");
        
        for (let instruccion of instrucciones) {
            instruccion.ejecutar(global);
            // nodoInicial.pushHijo(instruccion.ast());
        }
        var salida: string = getSalida();
        console.log("Errores", errores);
        // console.log("dot", nodoInicial.getDot());
        res.status(200).send({
            salida: salida,
            errores: errores,
        });
    } catch (error) {
        if (errores.length > 0) {
            var salida: string = getSalida();
            console.log("Errores", errores);
            res.status(500).send({ 
                error: salida,
                errores: errores,
            });
        }
    }
};