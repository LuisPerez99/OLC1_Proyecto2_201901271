import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';

function ToolBar() {

    const nuevoArchivo = () => {
        console.log('Nuevo Archivo');
    }

    const abrirArchivo = () => {
        console.log('Abrir Archivo');
    }

    const guardarArchivo = () => {
        console.log('Guardar Archivo');
    }

    return (
        <>
            <Menu as="div" className="relative inline-block text-left">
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
                                onClick={nuevoArchivo}ring-1 shadow-xs ring-gray-300 ring-inset
                                href="#"
                                className="block px-4 py-2 text-sm text-gray-100 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                            >
                                Nuevo Archivo
                            </a>
                        </MenuItem>
                        <MenuItem>
                            <a 
                                onClick={abrirArchivo}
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
            <Menu as = "div" className = "relative inline-block text-left" >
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
