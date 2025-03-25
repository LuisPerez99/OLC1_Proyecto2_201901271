import ToolBar from './components/toolbar'
import EditorComponent from './components/editor'
import { useState } from 'react'

function App() {
  const [code, setCode] = useState('')
  const [salida, setSalida] = useState('')

  return (
    <div className="bg-gray-700 h-screen">
      <ToolBar code={code} setCode={setCode} setSalida={setSalida} />
      <EditorComponent code={code} setCode={setCode} salida={salida} setSalida={setSalida} />
    </div>
  )
}

export default App
