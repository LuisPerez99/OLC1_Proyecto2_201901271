import Editor from '@monaco-editor/react';
import { Button } from '@headlessui/react';
import axios from 'axios';
import { useEffect } from 'react';

interface EditorProps {
    code: string;
    setCode: (code: string) => void;
    salida: string;
    setSalida: (salida: string) => void;
}

function EditorComponent({ code, setCode, salida, setSalida }: EditorProps) {

    const ejecutar = async () => {
        try {
            const res = await axios.post('http://localhost:3000/api/ejecutar', {
                entrada: code,
            });
            if (res.status === 200) {
                setSalida(res.data.salida);
            }
            if (res.status === 500) {
                setSalida(res.data.salida + "\n" + res.data.error);
            }
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                setSalida(error.response.data.salida);
            } else {
                setSalida("An unexpected error occurred.");
            }
            console.error("Error al ejecutar el código:", error);
        }
    }

    useEffect(() => {
        setCode(code);
        setSalida(salida);
    }, [code, setCode, salida, setSalida]);

    return (
        <>
            <div className="flex justify-between">
                <div className="w-1/2 px-4 pt-4">
                    <div className="text-gray-100 text-lg font-semibold">Entrada</div>
                    <div className='shadow-2xl'>
                        <Editor
                            height="80vh"
                            theme='vs-dark'
                            value={code}
                            onChange={(value) => setCode(value || '')}
                        />
                    </div>
                </div>
                <div className="w-1/2 px-4 pt-4">
                    <div className="text-gray-100 text-lg font-semibold">Consola</div>
                    <div className='shadow-2xl'>
                        <Editor
                            height="80vh"
                            theme='vs-dark'
                            options={{ readOnly: true }}
                            value={salida}
                        />
                    </div>
                </div>
            </div>
            <div className="flex justify-end m-4">
                <Button
                    className="p-2 rounded-md bg-gray-600 text-gray-100 hover:bg-gray-50 hover:text-gray-900 cursor-pointer shadow-2xl"
                    onClick={ejecutar}
                >
                    Ejecutar
                </Button>
            </div>
        </>
    );
}

export default EditorComponent;
