import { Error } from "../error/Error";

export var salidasConsola: string [] = [];
export var errores: Error [] = [];

export function getSalida(): string {
    var salida = "";
    for (let i = 0; i < salidasConsola.length; i++) {
        salida += salidasConsola[i];
        if (i < salidasConsola.length - 1) {
            salida += "\n";
        }
    }
    if (errores.length > 0) {
        if (salida != "") {
            salida += "\n\n---------------ERRORES-------------\n";
        } else {
            salida += "---------------ERRORES-------------\n";
        }
        for (var i = 0; i < errores.length; i++) {
            salida += errores[i].toString();
            if (i < errores.length - 1) {
                salida += "\n";
            }
        }
    }
    return salida;
}

export function getErrores (): Error [] {
    return errores;
} 

export function limpiarSalidas() {
    salidasConsola.splice(0, salidasConsola.length);
    errores.splice(0, errores.length);
}
