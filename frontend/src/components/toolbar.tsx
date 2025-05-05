import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import axios from 'axios';
import { useRef } from 'react';

interface Errores {
    descripcion: string;
    tipo: string;
    linea: number;
    columna: number;
}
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
interface ToolBarProps {
    code: string;
    setCode: (code: string) => void;
    setSalida: (salida: string) => void;
    setShowErrores: (estado: boolean) => void;
    setErrores: (errores: Errores[]) => void;
    setSimbolos: (simbolos: Simbolo[]) => void;
    setShowSimbolos: (estado: boolean) => void;
}

function ToolBar({ code, setCode, setSalida, setShowErrores, setErrores, setSimbolos, setShowSimbolos}: ToolBarProps) {

    const fileInputRef = useRef<HTMLInputElement>(null);

    const nuevoArchivo = () => {
        setCode('');
        setSalida('');
    }

    const abrirArchivo = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) {
            return;
        }
        
        if (file.name.split('.').pop() !== 'ci') {
            alert('Debe ser un archivo .ci');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = async (e) => {
            const text = e.target?.result as string;
            setCode(text);
        }
        reader.readAsText(file);
    }

    const guardarArchivo = () => {
        const element = document.createElement('a');
        const file = new Blob([code], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = 'archivo.ci';
        document.body.appendChild(element);
        element.click();
    }

    const mostrarReporteErrores = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/errores', {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (res.status === 200) {
                const erroresData = res.data.errores;
                console.log('Errores:', res);
                setErrores(erroresData);
            } else {
                console.error('Error al obtener los errores');
            }
        } catch (error) {
            console.error('Error al obtener los errores:', error);
        }

       setShowErrores(true);
    }

    const mostrarTablaSimbolos = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/simbolos', {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (res.status === 200) {
                const simbolosData = res.data.simbolos;
                console.log('Simbolos:', simbolosData);
                setSimbolos(simbolosData);
            } else {
                console.error('Error al obtener los símbolos');
            }
        } catch (error) {
            console.error('Error al obtener los símbolos:', error);
        }
        setShowSimbolos(true);
    }

    return (
        <>
            <input
                id="fileInput"
                ref={fileInputRef}
                type="file"
                onChange={abrirArchivo}
                style={{ display: 'none' }}
            />
            <Menu as="div" className="relative inline-block text-left shadow-lg">
                <div>
                    <MenuButton 
                        className="inline-flex w-full justify-center gap-x-1.5 border-r-white border-r-2 bg-gray-600 px-3 py-2 text-sm font-semibold text-gray-100 hover:bg-gray-50 hover:text-gray-900"
                    >
                        Archivo
                    </MenuButton>
                </div>
                
                <MenuItems
                    transition
                    className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-gray-600 ring-1 shadow-lg ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                >
                    <div className='py-1'>
                        <MenuItem>
                            <a  
                                onClick={nuevoArchivo}
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-100 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                            >
                                Nuevo Archivo
                            </a>
                        </MenuItem>
                        <MenuItem>
                            <a
                                onClick={() => fileInputRef.current?.click()}
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-100 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                            >
                                Abrir Archivo
                            </a>
                        </MenuItem>
                        <MenuItem>
                            <a 
                                onClick={guardarArchivo}
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-100 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                            >
                                Guardar Archivo
                            </a>
                        </MenuItem>
                    </div>
                </MenuItems>
            </ Menu>
            <Menu as = "div" className = "relative inline-block text-left shadow-lg" >
                <div>
                    <MenuButton
                        className="inline-flex w-full justify-center gap-x-1.5 bg-gray-600 px-3 py-2 text-sm font-semibold text-gray-100 hover:bg-gray-50 hover:text-gray-900"
                    >
                        Reportes
                    </MenuButton>
                </div>
                <MenuItems
                    transition
                    className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-gray-600 ring-1 shadow-lg ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                >
                    <div className='py-1'>
                        <MenuItem>
                            <a
                                onClick={mostrarReporteErrores}
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-100 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                            >
                                Reporte de Errores
                            </a>
                        </MenuItem>
                        <MenuItem>
                            <a
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-100 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                            >
                                Generar Árbol de Análisis Sintáctico
                            </a>
                        </MenuItem>
                        <MenuItem>
                            <a
                                onClick={mostrarTablaSimbolos}
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-100 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                            >
                                Reporte de Tabla de Símbolos
                            </a>
                        </MenuItem>
                    </div>
                </MenuItems>
            </ Menu>
        </>
    )
}

export default ToolBar;
