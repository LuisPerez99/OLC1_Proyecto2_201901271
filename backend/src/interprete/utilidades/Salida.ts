import { Errores } from "../error/Errores";

export var salidasConsola: string [] = [];
export var errores: Errores [] = [];

export function getSalida(): string {
    var salida = "";
    for (let i = 0; i < salidasConsola.length; i++) {
        if (typeof salidasConsola[i] === "string") {
            salida += salidasConsola[i].replace(/\\n/g, '\n');
        } else {
            salida += String(salidasConsola[i]);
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

export function getErrores (): Errores [] {
    return errores;
} 

export function limpiarSalidas() {
    salidasConsola.splice(0, salidasConsola.length);
    errores.splice(0, errores.length);
}

export function limpiarErrores() {
    errores.splice(0, errores.length);
}
