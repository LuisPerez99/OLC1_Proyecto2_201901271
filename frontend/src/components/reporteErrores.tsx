import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';

interface Errores {
    descripcion: string;
    tipo: string;
    linea: number;
    columna: number;
}
interface ReporteErroresProps {
    showErrores: boolean;
    setShowErrores: (show: boolean) => void;
    errores: Errores[];
}

export default function ReporteErrores({ showErrores, setShowErrores, errores }: ReporteErroresProps) {
    return (
        <Dialog open={showErrores} onClose={() => setShowErrores(false)} transition className={"relative z-50"}>
            <DialogBackdrop className="fixed inset-0 bg-black opacity-30" />
            <DialogPanel className="fixed inset-0 flex items-center justify-center">
                <div className="bg-gray-800 rounded-lg p-6 w-1/2 max-h-screen overflow-hidden">
                    <button
                        className="absolute top-50 right-105 bg-red-700 text-white rounded-full p-2 hover:bg-white hover:text-red-700 transition duration-300 ease-in-out"
                        onClick={() => setShowErrores(false)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <DialogTitle className="text-lg font-semibold text-gray-100">Reporte de Errores</DialogTitle>
                    <div className="mt-4 overflow-y-auto max-h-96">
                        {errores ? (
                            <table className="min-w-full divide-y divide-gray-700 bg-white">
                                <thead>
                                    <tr>
                                        <th className="px-4 py-2 text-left text-black">#</th>
                                        <th className="px-4 py-2 text-left text-black">Descripción</th>
                                        <th className="px-4 py-2 text-left text-black">Tipo</th>
                                        <th className="px-4 py-2 text-left text-black">Línea</th>
                                        <th className="px-4 py-2 text-left text-black">Columna</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {errores.map((error, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-2 text-black">{index + 1}</td>
                                            <td className="px-4 py-2 text-black">{error.descripcion}</td>
                                            <td className="px-4 py-2 text-black">{error.tipo}</td>
                                            <td className="px-4 py-2 text-black">{error.linea}</td>
                                            <td className="px-4 py-2 text-black">{error.columna}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-green-400">No se encontraron errores.</div>
                        )}
                    </div>
                </div>
            </DialogPanel>
        </Dialog>
    );
}

