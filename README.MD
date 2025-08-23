# 📚 Actividad ABP4: JavaScript Asíncrono

## Descripción del Proyecto

Este proyecto es una demostración de los diferentes mecanismos de programación asíncrona en `JavaScript`. La actividad se enfoca en resolver un problema de simulación de consulta a un servidor, aplicando y distinguiendo el uso de **Callbacks, Promesas y Async/Await.**
El código se desarrolló utilizando características modernas de **ES6+** para una sintaxis clara, legible y eficiente.

---

## Requerimientos Cumplidos

### Programación Asíncrona

- **Uso de Callbacks:** Se implementó una función `(obtenerUsuarioCallback)` que simula una consulta de 2 segundos. Una vez que la operación termina, esta función invoca un callback para manejar los datos del usuario, demostrando el patrón básico de control de flujo asíncrono.
- **Uso de Promesas:** Se creó una función `(obtenerUsuarioPromesa)` que retorna una `Promise`. Esta promesa se `resuelve` después de una demora de 2 segundos, y se consume utilizando los métodos `.then()` y `.catch()` para procesar los datos o manejar un posible error.
- **Uso de Async/Await:** Se implementó una función async `(obtenerUsuarioAsync)` que utiliza la palabra clave `await` para esperar el resultado de la `Promise`. Este enfoque permite escribir código asíncrono con una sintaxis que se asemeja al código síncrono, mejorando la legibilidad.

---

## Tecnologías Utilizadas

- **JavaScript (ES6+):** Lenguaje principal para la lógica del programa.
- **Node.js:** Entorno de ejecución para ejecutar las dependencias del proyecto.

---

## Estructura del Proyecto

El proyecto se compone de los siguientes archivos:
```
/
├── js/
│   └── main.js             # Contiene el código de las funciones de programación asíncrona.
└── index.html              # Archivo HTML que enlaza el script de main.js para su ejecución en el navegador.
```
## Instalación y Uso

Sigue estos pasos para ver el proyecto en acción:

1.  Abre el archivo `index.html` en tu navegador web.
2.  Abre las herramientas del desarrollador (generalmente con F12 o clic derecho -> "Inspeccionar").
3. Selecciona la pestaña "Consola" para ver los resultados de la ejecución de todas las funciones asíncronas. Verás cómo cada resultado aparece con un retraso, confirmando el comportamiento esperado.
