# Actividad: Aplicación de Programación Orientada a Objetos (ES5) en JavaScript

## 📋 Descripción del Proyecto

Este proyecto es una solución en JavaScript para un consultorio médico. El programa está diseñado para gestionar los datos de los pacientes, permitiendo almacenar, modificar y buscar información de forma organizada.

La actividad se desarrolló utilizando el paradigma de la Programación Orientada a Objetos (POO) bajo la sintaxis **ES5** de JavaScript, empleando **funciones constructoras** y la propiedad **`prototype`**.

---

## 🚀 Requerimientos de la Actividad

1.  **Código en ES5:** La solución fue implementada íntegramente con funciones constructoras, sin usar la sintaxis de `class` de ES6.
2.  **Métodos en `prototype`:** Se crearon métodos en el `prototype` del objeto `Consultorio` para buscar pacientes por nombre y para mostrar un listado completo de todos los pacientes.
3.  **Funciones Constructoras:** Se definieron dos funciones constructoras: `Consultorio` y `Paciente`.
4.  **Getters y Setters:** Se implementaron métodos `getters` y `setters` en la función `Paciente` para proteger los datos (encapsulamiento) y controlar su acceso y modificación.
5.  **Instanciación:** Todos los objetos (`Consultorio` y `Paciente`) se instanciaron correctamente con la palabra clave `new`.

---

## 🛠️ Estructura del Proyecto
```
├── PA_JavaScript/
│   ├── js/
│   │   └── main.js          # Lógica principal del programa con POO en ES5.
│   ├── index.html           # Archivo HTML para ejecutar el script en el navegador.
│   └── README.md            # Documento que describe el proyecto.

---
```

## 🖥️ Cómo Probar el Código

Para ver el programa en funcionamiento:

1.  Abre el archivo `index.html` en tu navegador web de preferencia (Google Chrome, Firefox, etc.).
2.  Una vez que la página esté cargada, abre las **herramientas de desarrollador** presionando `F12`.
3.  Ve a la pestaña **"Console"**. Aquí podrás ver la salida de los métodos, incluyendo el listado de pacientes, los resultados de la búsqueda y la actualización de un dato a través de un `setter`.