# Manual Técnico - SimpliCode

## Información del Sistema

El proyecto **SimpliCode** consiste en desarrollar un **intérprete** para un lenguaje de programación personalizado, utilizando los conocimientos de análisis léxico y sintáctico adquiridos en el curso de Organización de Lenguajes y Compiladores 1. La aplicación se implementó con una arquitectura **cliente-servidor**, con un frontend en el que el usuario puede escribir código que luego es enviado al backend donde un intérprete se va a encargar de procesarlo y mostrar tanto los resultados en consola como reportes de errores y la tabla de símbolos generada con dicho código.

## Requisitos de Hardware

- **CPU: Intel Core i3**
- **Disco Duro:** 6 Gb
- **Ram:** 4Gb

## Requisitos de Software

- **SO:** Windows 11 64-bit
- **Versión de Node:** 23.10.0
- **Versión de npm:** 11.3.0
- **Resolución de pantalla:** 1024x768

## Librerías

- **jison:** Esta librería se utilizó para generar el parser que analiza el código, es un generador de analizadores sintácticos para JavaScript, inspirado en herramientas clásicas como Flex. Permite definir gramáticas formales en formato BNF (Backus-Naur Form) y genera automáticamente un analizador léxico-sintáctico capaz de procesar lenguajes estructurados.
- **Express.js:** Se utilizó para crear el backend del proyecto, es un framework minimalista y flexible para Node.js diseñado para construir aplicaciones y APIs RESTful de manera rápida y eficiente.
- **React:** Se utilizó para crear el frontend del proyecto, es una biblioteca para construir interfaces de usuario interactivas y eficientes, se centra en la creación de componentes reutilizables que actualizan y renderizan eficientemente cuando cambian los datos.
- **Vite:** Es un *bundler* y servidor de desarrollo de aplicaciones web modernas, diseñado para ser rápido, ligero y eficiente.
- **Typescript:** Es un *superset* de JavaScript desarrollado por Microsoft que añade tipado estático y otras funcionalidades avanzadas al lenguaje. El código TypeScript se transpila a JavaScript estándar, lo que permite ejecutarlo en cualquier navegador o entorno como Node.js.
- **Tailwindcss:** Es un *framework de CSS utilitario* que permite diseñar interfaces directamente en el HTML usando clases predefinidas. En lugar de escribir estilos personalizados en archivos `.css`, con Tailwind aplicas clases como `bg-blue-500`, `text-center`, `p-4`, etc., directamente a tus elementos, este se utilizo para estilizar el frontend de la aplicacion.

## Frontend

### Componente Editor

**Interfaces**

- **EditorProps:** Interfaz que representa las propiedades del componente.
    
    ```jsx
    interface EditorProps {    
    	code: string;    
    	setCode: (code: string) => void;    
    	salida: string;    
    	setSalida: (salida: string) => void;
    }
    ```
    

**Funciones**

- **Ejecutar:** Es una función asíncrona que envía el código escrito en el editor al servidor mediante una solicitud HTTP POST a la URL `http://localhost:3000/api/ejecutar`.
    
    ```jsx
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
    ```
    
- **UseEffect:**
    - Se utiliza para sincronizar los valores de code y salida con sus respectivos estados.
    - Se ejecuta cada vez que cambian las dependencias (code, setCode, salida, setSalida).

```jsx
useEffect(() => {
    setCode(code);
    setSalida(salida);
}, [code, setCode, salida, setSalida]);
```

**Componente:**

- **Editor de Código:**
    - Utiliza el componente Editor de `@monaco-editor/react` para proporcionar un editor de texto interactivo.
    - Configurado con el tema `vs-dark` y una altura de `80vh`.
    - El contenido del editor se actualiza dinámicamente mediante la función setCode.
- **Consola de Salida:**
    - También utiliza el componente Editor de `@monaco-editor/react`, pero está configurado como de solo lectura (options={{ readOnly: true }}).
    - Muestra la salida generada por el servidor después de ejecutar el código.
- **Botón "Ejecutar":**
    - Un botón estilizado con Tailwind CSS que llama a la función ejecutar al hacer clic.
    - Permite enviar el código al servidor para su ejecución.

```jsx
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
```

### Componente Toolbar

**Interfaces:**

- **Errores:** Representa la estructura de un error, se uso para pasarlo como tipo a setErrores.
    
    ```jsx
    interface Errores {    
    	descripcion: string;    
    	tipo: string;    
    	linea: number;    
    	columna: number;
    }
    ```
    
- **Simbolo:** Representa la estructura de un simbolo, se uso para pasarlo como tipo a setSimbolos.
    
    ```jsx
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
    ```
    
- **ToolBarProps:** Define las propiedades de este componente.
    
    ```jsx
    interface ToolBarProps {
        code: string;
        setCode: (code: string) => void;
        setSalida: (salida: string) => void;
        setShowErrores: (estado: boolean) => void;
        setErrores: (errores: Errores[]) => void;
        setSimbolos: (simbolos: Simbolo[]) => void;
        setShowSimbolos: (estado: boolean) => void;
    }
    ```
    

**Funciones:**

- **nuevoArchivo:** Limpia el código fuente y la salida de la consola, creando un nuevo archivo vacío.
    
    ```jsx
    const nuevoArchivo = () => {
        setCode('');
        setSalida('');
    }
    ```
    
- **abrirArchivo:** Permite al usuario cargar un archivo `.ci` desde su sistema de archivos. Utiliza un FileReader para leer el contenido del archivo y actualizar el estado del código fuente.
    
    ```jsx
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
    ```
    
- **guardarArchivo:** Descarga el código fuente actual como un archivo `.ci` en el sistema del usuario.
    
    ```tsx
    const guardarArchivo = () => {
        const element = document.createElement('a');
        const file = new Blob([code], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = 'archivo.ci';
        document.body.appendChild(element);
        element.click();
    }
    ```
    
- **mostrarReporteErrores:** Realiza una solicitud HTTP GET al endpoint `http://localhost:3000/api/errores` para obtener los errores generados. Actualiza el estado de los errores y muestra el modal correspondiente.
    
    ```tsx
    const mostrarReporteErrores = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/errores', {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            
            if (res.status === 200) {
                const erroresData = res.data.errores;
                setErrores(erroresData);
            } else {
                console.error('Error al obtener los errores');
            }
        } catch (error) {
            console.error('Error al obtener los errores:', error);
        }
        
        setShowErrores(true);
    }
    ```
    
- **mostrarTablaSimbolos:** Realiza una solicitud HTTP GET al endpoint `http://localhost:3000/api/simbolos` para obtener los símbolos generados. Actualiza el estado de los símbolos y muestra el modal correspondiente.
    
    ```tsx
     const mostrarTablaSimbolos = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/simbolos', {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                
                if (res.status === 200) {
                    const simbolosData = res.data.simbolos;
                    setSimbolos(simbolosData);
                } else {
                    console.error('Error al obtener los símbolos');
                }
            } catch (error) {
                console.error('Error al obtener los símbolos:', error);
            }
            
            setShowSimbolos(true);
        }
    ```
    

**Componente:**

- **Menú "Archivo":** Contiene opciones para:
    - Crear un nuevo archivo.
    - Abrir un archivo existente.
    - Guardar el archivo actual.
    
    ```tsx
    <Menu as="div" className="relative inline-block text-left shadow-lg">
        <div>
            <MenuButton className="inline-flex w-full justify-center gap-x-1.5 border-r-white border-r-2 bg-gray-600 px-3 py-2 text-sm font-semibold text-gray-100 hover:bg-gray-50 hover:text-gray-900">
                Archivo
            </MenuButton>
        </div>
        
        <MenuItems
            transition
            className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-gray-600 ring-1 shadow-lg ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
        >
            <div className="py-1">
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
    </Menu>
    ```
    
- **Menú "Reportes":** Contiene opciones para:
    - Mostrar el reporte de errores.
    - Generar un árbol de análisis sintáctico (sin implementar en este código).
    - Mostrar el reporte de la tabla de símbolos.
    
    ```tsx
    <Menu as="div" className="relative inline-block text-left shadow-lg">
      <div>
        <MenuButton className="inline-flex w-full justify-center gap-x-1.5 bg-gray-600 px-3 py-2 text-sm font-semibold text-gray-100 hover:bg-gray-50 hover:text-gray-900">
          Reportes
        </MenuButton>
      </div>
      <MenuItems
        transition
        className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-gray-600 ring-1 shadow-lg ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        <div className="py-1">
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
    </Menu>;
    ```
    
- **Estilización:** Utiliza clases de Tailwind CSS para el diseño y los estilos:
    - `bg-gray-600`, text-gray-100, `hover:bg-gray-50`, etc.
    - Los menús desplegables están estilizados con `@headlessui/react`.

### Componente TablaSimbolos

Contiene un componente React llamado TablaSimbolos, que utiliza la librería headlessui para mostrar un modal (diálogo) con una tabla que representa una "Tabla de Símbolos".

**Interfaces:**

- **Simbolo:** Representa la estructura del símbolo
    
    ```jsx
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
    ```
    
- **TablaSimbolosProps:** Define las propiedades que el componente TablaSimbolos.
    
    ```jsx
    interface TablaSimbolosProps {    
    	showSimbolos: boolean;    
    	setShowSimbolos: (estado: boolean) => void;
    	simbolos: Simbolo[];
    }
    ```
    

**Funciones:**

- **CerrarTabla:** Cambia el valor de setShowSimbolos a false para cerrar el modal.
    
    ```jsx
    const cerrarTabla = () => {
        setShowSimbolos(false);
    }
    ```
    
- **getTipo:** Convierte un número tipo en un string representativo del tipo de dato (e.g., "Entero", "Decimal", "Booleano", etc.).
    
    ```jsx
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
    ```
    

**Componente:**

Este contiene un componente Dialog de la librería headlessui para mostrar un modal que contiene la tabla de símbolos.

```jsx
<Dialog open={showSimbolos} onClose={() => setShowSimbolos(false)} transition className={"relative z-50"}>
        <DialogBackdrop className="fixed inset-0 bg-black opacity-30" />
        <DialogPanel className="fixed inset-0 flex items-center justify-center">
            <div className="bg-gray-800 rounded-lg p-6 w-1/2 max-h-screen overflow-hidden">
                <button
                    className="absolute top-50 right-105 bg-red-700 text-white rounded-full p-2 hover:bg-white hover:text-red-700 transition duration-300 ease-in-out"
                    onClick={cerrarTabla}
                >
                    <svg xmlns="<http://www.w3.org/2000/svg>" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
```

### Componente Reporte de Errores

**Interfaces:**

- **Errores:** Representa la estructura de un error.
    
    ```tsx
    interface Errores {
      descripcion: string;
      tipo: string;
      linea: number;
      columna: number;
    }
    ```
    
- **ReporteErroresProps:** Define las propiedades que el componente ReporteErrores recibe.
    
    ```tsx
    interface ReporteErroresProps {
        showErrores: boolean;
        setShowErrores: (show: boolean) => void;
    }
    ```
    

**Componente:**

Contiene un componente React llamado ReporteErrores. Este componente está diseñado para mostrar un modal (diálogo) que presenta un reporte de errores en formato de tabla. Utiliza la librería `@headlessui/react` para la implementación del modal y Tailwind CSS para los estilos.

- **Modal:**
    - Utiliza el componente Dialog de `@headlessui/react` para mostrar un modal centrado en la pantalla.
    - Incluye un botón de cierre que llama a la función setShowErrores(false) para cerrar el modal.
- **Tabla de Errores:**
    - Si el arreglo errores contiene datos, se muestra una tabla con las siguientes columnas:
        1. `#`: Índice del error.
        2. `Descripción`: Descripción del error.
        3. `Tipo`: Tipo del error.
        4. `Línea`: Línea donde ocurrió el error.
        5. `Columna`: Columna donde ocurrió el error.
    - Cada fila de la tabla representa un error, y los datos se generan dinámicamente utilizando el método map.
- **Mensaje Alternativo:**
    - Si el arreglo errores está vacío o es `null`, se muestra un mensaje: "No se encontraron errores."

```tsx
<Dialog
  open={showErrores}
  onClose={() => setShowErrores(false)}
  transition
  className={"relative z-50"}
>
  <DialogBackdrop className="fixed inset-0 bg-black opacity-30" />
  <DialogPanel className="fixed inset-0 flex items-center justify-center">
    <div className="bg-gray-800 rounded-lg p-6 w-1/2 max-h-screen overflow-hidden">
      <button
        className="absolute top-50 right-105 bg-red-700 text-white rounded-full p-2 hover:bg-white hover:text-red-700 transition duration-300 ease-in-out"
        onClick={() => setShowErrores(false)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
      <DialogTitle className="text-lg font-semibold text-gray-100">
        Reporte de Errores
      </DialogTitle>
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
</Dialog>;
```

## Backend

El backend es el núcleo del intérprete. Se encarga de:

1. **Análisis Sintáctico:**
    - Utiliza un archivo Parser.jison para definir la gramática del lenguaje y generar un árbol de análisis sintáctico (AST).
        - Este archivo se define de este modo:
            
            ```
            %{
            	//aqui se puede ingresar codigo javascript
            }%
            %lex
            // se ingresan expresiones regulares
            UNUSED          [\s\r\t]+
            CONTENIDO       ([^\n\"\\]|\\.)
            IDENTIFICADOR   [a-zA-Z_][a-zA-Z0-9_]*
            CADENA          \"({CONTENIDO}*)\"
            CARACTER        \'({CONTENIDO})\'
            ENTERO          [0-9]+\b
            DECIMAL         [0-9]+[.][0-9]+\b
            COMMENT         \/\/.*
            COMMENTMULTI    [/][*][^*]*[*]+([^/*][^*]*[*]+)*[/]
            %%
            // se definen tokens
            {IDENTIFICADOR} { return 'TK_IDENTIFICADOR'; }
            {CADENA}        { yytext = yytext.substr(1,yyleng - 2); return 'TK_CADENA'; }
            {CARACTER}  { yytext = yytext.substr(1,yyleng - 2); return 'TK_CARACTER'; }
            {DECIMAL}       { return 'TK_DECIMAL'; }
            {ENTERO}        { return 'TK_ENTERO'; }
            // se definen palabras reservadas
            'ingresar'  { return 'PR_INGRESAR'; }
            'como'      { return 'PR_COMO'; }
            'con'       { return 'PR_CON'; }
            'valor'     { return 'PR_VALOR'; }
            // etc
            . {//Manejo de errores }
            <<EOF>>     { return 'EOF'; } //fin del archivo
            /lex
            
            // Analisis sintactico
            %{
            	//Codigo javascript
            }%
            
            // precedencia de operadores
            %left 'TK_OR'
            %left 'TK_AND'
            %right 'TK_NOT'
            %left 'TK_IGUAL' 'TK_DIFERENTE'
            %left 'TK_MENOR' 'TK_MENORIGUAL' 'TK_MAYOR' 'TK_MAYORIGUAL'
            %left 'TK_SUMA' 'TK_MENOS'
            %left 'TK_MULTIPLICACION' 'TK_DIVISION' 'TK_MODULO'
            %nonassoc 'TK_POTENCIA'
            %right TK_NEGACIONUNARIA
            
            // se define la gramatica
            %start INICIO
            %%
            
            INICIO :    INSTRUCCIONES EOF   { return $1; }      
            	EOF                 { return []; }  ;
            	
            INSTRUCCIONES :     INSTRUCCIONES INSTRUCCION   { $$.push($2); }   |    
            	INSTRUCCION                 { $$ = [$1]; }     ;
            	
            INSTRUCCION :    
            	DECLARACION         { $$ = $1; }   |    
            	ASIGNACION          { $$ = $1; }   |    
            	INCREMENTO          { $$ = $1; }   |    
            	DECREMENTO          { $$ = $1; }   |    
            	SI                  { $$ = $1; }   |    
            	SEL_MULTIPLE        { $$ = $1; }   |
            	PARA                { $$ = $1; }   |    
            	MIENTRAS            { $$ = $1; }   | 
            	error          { //Manejo de errores }
            
            ```
            
    - Implementa clases para manejar expresiones, instrucciones, y estructuras del lenguaje.
        
        ```jsx
        const { Tipo } = require("../utilidades/Tipo");
        const { Declaracion } = require("../clases/instrucciones/Declaracion");
        const { Asignacion } = require("../clases/instrucciones/Asignacion");
        const { DecLista } = require("../clases/instrucciones/DecLista");
        const { Imprimir } = require("../clases/instrucciones/Imprimir");
        const { Si } = require("../clases/instrucciones/Si");
        ```
        
        **Ejemplo:**
        
        ```tsx
        export class Imprimir extends Instruccion {    
        	constructor(
        		linea: number, 
        		columna: number,
        		private expresion: Expresion, 
        		private isNl: boolean = false
        	) {        
        		super(linea, columna, TipoInstruccion.IMPRIMIR);    
        	}
          
          public ejecutar(entorno: Entorno): any {        
        	  if (this.isNl) {            
        		  let valor = this.expresion ? this.expresion.ejecutar(entorno) : null;
        		  entorno.setPrint(valor ? valor.valor + '\n' : '');        
        		 }                
        		 if (!this.isNl) {            
        			 let valor = this.expresion ? this.expresion.ejecutar(entorno) : null;            
        			 entorno.setPrint(valor ? valor.valor : '');        
        		}    
        	}
        
         
        ```
        
2. **Ejecución del Código:**
    - Interpreta el código ingresado, ejecuta las instrucciones y genera resultados.
    - Maneja estructuras como ciclos (Mientras, Para), condicionales (Si), funciones, procedimientos, y más.
3. **Gestión de Errores:**
    - Detecta y reporta errores sintácticos y léxicos.
        
        ```jsx
        .               { errores.push(new Errores(`Caracter no reconocido "${yytext}"`, TipoError.LEXICO, yylloc.first_line, yylloc.first_column)); }
        
        error           { errores.push(new Errores(`No se esperaba "${yytext}"`, TipoError.SINTACTICO, this._$.first_line, this._$.first_column)); }
        ```
        
    - Los errores se almacenan y pueden ser consultados mediante un endpoint.
        
        ```tsx
        export const getErroresReporte = async (req: Request, res: Response) => {
          try {
            const errores = getErrores();
            console.log(errores);
            res.status(200).json({ errores });
          } catch (error) {
            console.error("Error al obtener los errores:", error);
            res.status(500).json({ error: "Error al obtener los errores" });
          }
        };
        ```
        
4. **Tabla de Símbolos:**
    - Mantiene un registro de las variables, funciones, procedimientos y objetos definidos en el código.
        
        ```tsx
        class Tabla {    
        	public simbolos: SimboloTabla[];    
        		constructor() {        
        			this.simbolos = [];    
        		}
            public push(simbolo: SimboloTabla): void {        
        	    if (this.validarSimbolo(simbolo)) {            
        		    this.simbolos.push(simbolo);        
        		  }    
        		}
        }
        ```
        
        ```tsx
        export class SimboloTabla {    
        	public indice: number;    
        	constructor(
        		private linea: number, 
        		private columna: number,
        		private isVariable: boolean, 
        		private isPrimitive: boolean, 
        		private valor: any, 
        		private tipo: Tipo, 
        		private id: string, 
        		private nombreEntorno: string
        	) {        
        		this.indice = 0;    
        	}
        ```
        
    - Permite consultar información sobre los símbolos en tiempo de ejecución.
        
        ```tsx
        export const getSimbolos = async (req: Request, res: Response) => {
          try {
            const simbolos = tablaSimbolos.simbolos;
            console.log(simbolos);
            res.status(200).json({ simbolos: simbolos });
          } catch (error) {
            console.error("Error al obtener los símbolos:", error);
            res.status(500).json({ error: "Error al obtener los símbolos" });
          }
        };
        ```
        
5. **Endpoints REST:**
    - Proporciona endpoints para interactuar con el intérprete desde el frontend:
        - `/api/ejecutar`: Ejecuta el código ingresado.
        - `/api/errores`: Devuelve los errores detectados.
        - `/api/simbolos`: Devuelve la tabla de símbolos generada.
        
        ```tsx
        import express from "express";
        import { ejecutar } from "../controller/ejecutarController";
        import { getSimbolos } from "../controller/tablaSimbolosController";
        import { getErroresReporte } from "../controller/reporteErroresController";
        
        const router = express.Router();
        
        router.post("/ejecutar", ejecutar);
        router.get("/simbolos", getSimbolos);
        router.get("/errores", getErroresReporte);
        
        export default router;
        ```