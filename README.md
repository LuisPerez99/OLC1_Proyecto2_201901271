# SimpliCode — intérprete de lenguaje de programación

Intérprete completo para un lenguaje propio, con editor web, consola interactiva, tabla
de símbolos y reporte de errores léxicos, sintácticos y semánticos.

El parser se genera a partir de una **gramática BNF** con **Jison**; el análisis y la
ejecución se implementan en **TypeScript** sobre un AST con clases por tipo de expresión e
instrucción.

> Proyecto 2 del curso Organización de Lenguajes y Compiladores 1 — USAC, 2025.

## Características del lenguaje

| Categoría | Soportado |
| --- | --- |
| Tipos | Entero, decimal, cadena, booleano, carácter |
| Operadores | Aritméticos, relacionales, lógicos, casteo, incremento/decremento |
| Control de flujo | `si` / `sino`, `seleccionar`, `para`, `mientras`, `repetir`, `detener`, `continuar` |
| Funciones | Declaración, parámetros, `retorno`, recursión |
| Estructuras | Objetos con atributos y métodos, procedimientos |
| Colecciones | Listas: declaración, acceso, modificación y longitud |
| Entrada/salida | `imprimir`, consola de salida |
| Errores | Reporte léxico, sintáctico y semántico con línea y columna |

## Arquitectura

```
┌────────────────────────────┐
│  Editor (React + Monaco)   │
│  consola · símbolos · errores
└─────────────┬──────────────┘
              │ POST /api/ejecutar { entrada }
┌─────────────▼──────────────┐
│      Express (TypeScript)  │
│  routes → controller       │
└─────────────┬──────────────┘
              │ parser.parse()
┌─────────────▼──────────────┐
│   Parser generado (Jison)  │
└─────────────┬──────────────┘
              │ AST
┌─────────────▼──────────────┐
│  Intérprete sobre el AST   │
│  Entorno · Tabla de símbolos│
└─────────────┬──────────────┘
              │ salida / errores
┌─────────────▼──────────────┐
│  Respuesta JSON al cliente │
└────────────────────────────┘
```

## Stack

**Backend:** Node.js, Express, TypeScript, Jison
**Frontend:** React 19, Vite, TypeScript, Monaco Editor, Tailwind CSS, Axios

## Ejecución local

```bash
# 1. Backend (puerto 3000)
cd backend
npm install
npm run jison      # regenera el parser desde Parser.jison (opcional)
npm run dev

# 2. Frontend (puerto 5173)
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`.

> El frontend apunta a `http://localhost:3000`. Si cambias el puerto del backend,
> actualiza las URLs en `frontend/src/components/`.

## API

| Método | Ruta | Cuerpo | Respuesta |
| --- | --- | --- | --- |
| POST | `/api/ejecutar` | `{ "entrada": "<código>" }` | `{ "salida": "..." }` |
| GET | `/api/simbolos` | — | Tabla de símbolos de la última ejecución |
| GET | `/api/errores` | — | Errores de la última ejecución |

Ejemplo:

```bash
curl -X POST http://localhost:3000/api/ejecutar \
  -H "Content-Type: application/json" \
  -d '{"entrada":"imprimir(\"hola\");"}'
```

## Gramática

La definición completa —terminales, no terminales y producciones— está en
[`Documentación/Gramática.md`](Documentación/Gramática.md), y la implementación del
parser en `backend/src/interprete/parser/Parser.jison`.

## Estructura

```
.
├── backend/
│   └── src/
│       ├── controller/     # ejecutar, errores, tabla de símbolos
│       ├── interprete/
│       │   ├── clases/     # expresiones, instrucciones, entornos
│       │   ├── parser/     # Parser.jison (gramática) y Parser.js generado
│       │   └── utilidades/ # tipos, nodos, salida
│       └── routes/
├── frontend/
│   └── src/
│       ├── components/     # editor, toolbar, tabla de símbolos, errores
│       └── App.tsx
└── Documentación/          # gramática, manual técnico y manual de usuario
```

## Documentación

- [Gramática del lenguaje](Documentación/Gramática.md)
- [Manual técnico](Documentación/Manual%20Técnico%20-%20SimpliCode.md)
- [Manual de usuario](Documentación/Manual%20de%20Usuario%20-%20SimpliCode.md)

## Autor

**Luis Pedro Pérez Monzón** — carné 201901271
Universidad de San Carlos de Guatemala
