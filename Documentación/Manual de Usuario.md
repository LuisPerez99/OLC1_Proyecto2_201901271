# Manual de Usuario

## Información del Sistema

El proyecto **SimpliCode** consiste en desarrollar un **intérprete** para un lenguaje de programación personalizado, utilizando los conocimientos de análisis léxico y sintáctico adquiridos en el curso de Organización de Lenguajes y Compiladores 1. La aplicación se implementó con una arquitectura **cliente-servidor**, con un frontend en el que el usuario puede escribir código que luego es enviado al backend donde un intérprete se va a encargar de procesarlo y mostrar tanto los resultados en consola como reportes de errores y la tabla de símbolos generada con dicho código.

## Requisitos de Hardware

- **CPU: Intel Core i3**
- **Disco Duro:** 6 Gb
- **Ram:** 4Gb

## Requisitos de Software

- **SO:** Windows 11 64-bit
- **Resolución de pantalla:** 1024x768

# Uso del programa

## Interfaz

![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/imagen.png)

- **Entrada:** En este editor se ingresa el código, se pueden cargar archivos que luego aparecerán aquí y luego ejecutaran las instrucciones que contiene.
    
    ![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/imagen%201.png)
    
- **Consola:** Aquí se mostrarán los resultados del código después de ejecutarlo, también muestra los errores.
    
    ![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/4d50e6c2-36a0-4c3d-8ff1-57a26d7aa1a4.png)
    
- **Botón ejecutar:** Con este botón se ejecuta el código ingresado en el editor de entrada.
- **Menú Archivo**
    
    ![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/imagen%202.png)
    
    - **Nuevo Archivo:** Borra el contenido de entrada y la consola para ingresar un archivo nuevo.
    - **Abrir Archivo:** Abre un selector para cargar un archivo.
        
        ![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/imagen%203.png)
        
    - **Guardar Archivo:** Guarda un archivo en el sistema con el contenido del editor de entrada.
- **Menú Reportes:**
    
    ![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/imagen%204.png)
    
    - **Reporte de Errores:** Abre un modal con el reporte de los errores léxicos y sintácticos del código.
        
        ![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/imagen%205.png)
        
    - **Generar Árbol de Análisis Sintáctico:** Función en desarrollo.
        
        (No hace nada)
        
    - **Reporte de Tabla de Símbolos:** Abre un modal con el reporte de la tabla de símbolos generada durante la ejecución del código.
        
        ![imagen.png](Manual%20de%20Usuario%201eac1e700e8c80aaa602e0367ded5c13/imagen%206.png)