import ToolBar from './components/toolbar';
import EditorComponent from './components/editor';
import { useState } from 'react';
import ReporteErrores from './components/reporteErrores';

function App() {
  const [code, setCode] = useState('');
  const [salida, setSalida] = useState('');
  const [showErrores, setShowErrores] = useState(false);

  const updateErrores = () => {
    const erroresGuardados = localStorage.getItem('errores');
    if (erroresGuardados) {
      setShowErrores(true);
    }
  };

  return (
    <div className="bg-gray-700 h-screen">
      <ToolBar code={code} setCode={setCode} setSalida={setSalida} setShowErrores={setShowErrores} updateErrores={updateErrores}/>
      <EditorComponent code={code} setCode={setCode} salida={salida} setSalida={setSalida} />
      <ReporteErrores showErrores={showErrores} setShowErrores={setShowErrores} />
    </div>
  )
}

export default App
