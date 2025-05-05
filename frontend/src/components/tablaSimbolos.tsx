import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";

  
interface Simbolo {
    id: string;
    tipo: number;
    valor: number | string | boolean | null;
    isVariable: boolean;
    isPrimitive: boolean;
    nombreEntorno: string;
    tipoDato: string;
    linea: number;
    columna: number;
}

interface TablaSimbolosProps {
    showSimbolos: boolean;
    setShowSimbolos: (estado: boolean) => void;
    simbolos: Simbolo[];
}

export default function TablaSimbolos({ showSimbolos, setShowSimbolos, simbolos }: TablaSimbolosProps) {
    const cerrarTabla = () => {
        setShowSimbolos(false);
    }

    const getTipo = (tipo: number): string => {
        switch (tipo) {
            case 0:
                return "Entero";
            case 1:
                return "Decimal";
            case 2:
                return "Booleano";
            case 3:
                return "Caracter";
            case 4:
                return "Cadena";
            case 5:
                return "Nulo";
            default:
                return "Desconocido";
        } 
    }
    return (
        <Dialog open={showSimbolos} onClose={() => setShowSimbolos(false)} transition className={"relative z-50"}>
            <DialogBackdrop className="fixed inset-0 bg-black opacity-30" />
            <DialogPanel className="fixed inset-0 flex items-center justify-center">
                <div className="bg-gray-800 rounded-lg p-6 w-1/2 max-h-screen overflow-hidden">
                    <button
                        className="absolute top-50 right-105 bg-red-700 text-white rounded-full p-2 hover:bg-white hover:text-red-700 transition duration-300 ease-in-out"
                        onClick={cerrarTabla}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <DialogTitle className="text-lg font-semibold text-gray-100">Tabla de Símbolos</DialogTitle>
                    <div className="mt-4 overflow-y-auto max-h-96">
                        {simbolos ? (
                            <table className="min-w-full divide-y divide-gray-700 bg-white">
                                <thead>
                                    <tr>
                                        <th className="px-4 py-2 text-left text-black">#</th>
                                        <th className="px-4 py-2 text-left text-black">Id</th>
                                        <th className="px-4 py-2 text-left text-black">Tipo</th>
                                        <th className="px-4 py-2 text-left text-black">Valor</th>
                                        <th className="px-4 py-2 text-left text-black">Entorno</th>
                                        <th className="px-4 py-2 text-left text-black">Tipo de Dato</th>
                                        <th className="px-4 py-2 text-left text-black">Linea</th>
                                        <th className="px-4 py-2 text-left text-black">Columna</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {simbolos.map((simbolo, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-2 text-black">{index + 1}</td>
                                            <td className="px-4 py-2 text-black">{simbolo.id}</td>
                                            <td className="px-4 py-2 text-black">{getTipo(simbolo.tipo)}</td>
                                            <td className="px-4 py-2 text-black">{
                                                simbolo.valor === 'Funcion' ? '' :
                                                simbolo.valor === 'Procedimiento' ? '' :
                                                simbolo.valor === 'Metodo' ? '' :
                                                simbolo.valor === true ? 'verdadero' :
                                                simbolo.valor === false ? 'falso' :
                                                simbolo.valor
                                            }</td>
                                            <td className="px-4 py-2 text-black">{simbolo.nombreEntorno}</td>
                                            <td className="px-4 py-2 text-black">{
                                                simbolo.isVariable ? "Variable" :
                                                simbolo.isPrimitive ? "Primitivo" : 
                                                simbolo.valor === 'Funcion' ? "Funcion" :
                                                simbolo.valor === 'Procedimiento' ? "Procedimiento" :
                                                simbolo.valor === 'Metodo' ? "Metodo" : "Desconocido"
                                            }</td>
                                            <td className="px-4 py-2 text-black">{simbolo.linea}</td>
                                            <td className="px-4 py-2 text-black">{simbolo.columna}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-green-400">No se encontraron símbolos.</div>
                        )}
                    </div>
                </div>
            </DialogPanel>
        </Dialog>
    );
}
