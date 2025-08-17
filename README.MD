# 🚚 Proyecto ExpressGo: Optimizador de Rutas (ES6+)

## Descripción del Proyecto

Este proyecto implementa un algoritmo en JavaScript moderno (ES6+) para resolver un problema de optimización de rutas para la empresa de reparto ExpressGo. El sistema procesa una lista de entregas, elimina direcciones duplicadas, consolida la cantidad de paquetes y genera un reporte legible y priorizado.

La solución está construida para ser compatible con una amplia gama de navegadores, tanto modernos como antiguos, utilizando herramientas de desarrollo estándar de la industria como **Webpack** y **Babel**.

## Organización del Proyecto

El proyecto sigue una estructura estándar para aplicaciones web modernas, utilizando las siguientes carpetas y archivos:
```
/
├── dist/                    # Carpeta de salida con el código empaquetado y listo para producción
│   └── bundle.js            # Archivo final transpila y empaquetado por Webpack
├── src/                     # Carpeta para todo el código fuente del proyecto
│   ├── data.json            # Datos iniciales en formato JSON para simular carga asíncrona
│   └── main.js              # Archivo principal que contiene el algoritmo en ES6+
├── .babelrc                 # Archivo de configuración para Babel
├── .gitignore               # Ignora archivos y carpetas que no deben ser subidos al repositorio
├── index.html               # Archivo HTML que carga el código empaquetado
├── package.json             # Archivo de configuración de npm con las dependencias y scripts
└── webpack.config.js        # Archivo de configuración para Webpack
```

## Requerimientos Cumplidos

El proyecto cumple con los siguientes puntos del desafío:

- **Procesamiento de Datos:** El algoritmo elimina direcciones duplicadas y suma los paquetes correspondientes utilizando la estructura de datos `Map` para un manejo eficiente.
- **Priorización de Rutas:** Las rutas se ordenan de forma descendente según la cantidad total de paquetes, garantizando una priorización efectiva para las entregas.
- **Generación de Reportes:** Se utiliza `Template literals` para crear un reporte claro y bien formateado que se muestra en la consola del navegador.
- **Uso de ES6+:** Se implementan más de ocho características modernas de JavaScript, incluyendo `let`, `const`, `Arrow functions`, `Destructuring`, `Spread operator`, `Map`, `async/await` y `Promises`.
- **Compatibilidad de Navegadores:** La configuración de **Webpack** y **Babel** asegura que el código JavaScript moderno sea transpila a una sintaxis compatible con navegadores más antiguos. Además, se incluye un polyfill para garantizar el funcionamiento de funcionalidades de ES6+ como las `Promises`.

## Tecnologías Utilizadas

- **JavaScript (ES6+):** Lenguaje principal del algoritmo.
- **Node.js y npm:** Entorno de ejecución y gestor de paquetes.
- **Webpack:** Empaquetador de módulos para compilar y optimizar el código.
- **Babel:** Transpilador de JavaScript para garantizar la compatibilidad con versiones antiguas del lenguaje.
- **core-js:** Biblioteca de polyfills para añadir soporte de funcionalidades modernas.

## Instalación y Uso

Sigue estos pasos para configurar y ejecutar el proyecto:

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/Ardana98/PA_JavaScript.git]
    cd [PA_JavaScript]
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Compilar y empaquetar el código:**
    ```bash
    npm run build
    ```

4.  **Ver el resultado:**
    Abre el archivo `index.html` en tu navegador y revisa la **consola del desarrollador** para ver el reporte de rutas optimizadas.