import ToolBar from './components/toolbar';
import EditorComponent from './components/editor';
import { useState } from 'react';
import ReporteErrores from './components/reporteErrores';
import TablaSimbolos from './components/tablaSimbolos';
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

function App() {
  const [code, setCode] = useState('');
  const [salida, setSalida] = useState('');
  const [showErrores, setShowErrores] = useState(false);
  const [showSimbolos, setShowSimbolos] = useState(false);
  const [errores, setErrores] = useState<Errores[]>([]);
  const [simbolos, setSimbolos] = useState<Simbolo[]>([]);

  return (
    <div className="bg-gray-700 h-screen">
      <ToolBar 
        code={code} 
        setCode={setCode} 
        setSalida={setSalida} 
        setShowErrores={setShowErrores} 
        setErrores={setErrores} 
        setSimbolos={setSimbolos} 
        setShowSimbolos={setShowSimbolos}
      />
      <EditorComponent code={code} setCode={setCode} salida={salida} setSalida={setSalida} />
      <ReporteErrores showErrores={showErrores} setShowErrores={setShowErrores} errores={errores} />
      <TablaSimbolos showSimbolos={showSimbolos} setShowSimbolos={setShowSimbolos} simbolos={simbolos} />
    </div>
  )
}

export default App
