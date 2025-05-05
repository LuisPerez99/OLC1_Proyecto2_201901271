import { Request, Response } from "express";
import { Entorno } from "../interprete/clases/entorno/Entorno";
import { getErrores, getSalida, limpiarSalidas, limpiarErrores } from "../interprete/utilidades/Salida";
import { limpiarSimbolos } from "../interprete/clases/entorno/Tabla";
import { Nodo } from "../interprete/utilidades/Nodo";
import { get } from "http";

export const ejecutar = async (req: Request, res: Response) => {
    const parser = require("../interprete/parser/Parser");
    const { entrada } = req.body;
    
    let nodoInicial = new Nodo("INICIO");
    try {
        // limpiar errores y simbolos
        limpiarSimbolos();
        limpiarErrores();
        limpiarSalidas();

        let instrucciones = parser.parse(entrada);
        const global: Entorno = new Entorno(null, "global");
        
        for (let instruccion of instrucciones) {
            instruccion.ejecutar(global);
            // nodoInicial.pushHijo(instruccion.ast());
        }
        var salida: string = getSalida();
        // console.log("dot", nodoInicial.getDot());
        // console.log("Salida:", salida);
        res.status(200).send({
            salida: salida,
        });
    } catch (error) {
        var salida: string = getSalida();
        console.log("Error:", error);
        res.status(500).send({
            error: getErrores(),
            salida: salida,
        });
    }
};