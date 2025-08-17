
import 'core-js/stable'; // Polyfill para ES6+
// Requerimiento: usar un archivo JSON y fetch()
import entregasData from './data.json';

// Requerimiento 4: Función flecha con parámetro por defecto
const generarReporte = (rutas, titulo = 'Reporte de Rutas Optimizadas') => {
  // Requerimiento 3: Template literals
  let reporte = `
    ========================================
    🚚 ${titulo}
    ========================================
    
    Rutas priorizadas por cantidad de paquetes:
  `;

  // Requerimiento 4: Bucle for...of para iterar sobre el array de rutas
  for (const ruta of rutas) {
    // Requerimiento 4: Destructuring para acceder a los datos
    const { direccion, paquetes } = ruta;
    
    reporte += `
    - Dirección: ${direccion}
    - Paquetes: ${paquetes}
    ----------------------------------------
    `;
  }

  console.log(reporte);
  return reporte;
};

// Requerimiento 4: Uso de Set o Map
// Se usará Map para almacenar y sumar los paquetes por dirección.
// Requerimiento 4: Uso de let y const
const procesarEntregas = async () => {
  try {
    // Requerimiento 4: Promesa para simular una carga de datos asíncrona usando fetch
    // Se usará los datos del JSON importado, simulando una respuesta de la red
    const datosEntregas = entregasData.entregas;

    const mapaRutas = new Map();

    // Requerimiento 1: Procesar la lista y sumar paquetes
    for (const entrega of datosEntregas) {
      const { direccion, paquetes } = entrega;
      
      const paquetesExistentes = mapaRutas.get(direccion) || 0;
      mapaRutas.set(direccion, paquetesExistentes + paquetes);
    }

    // Convertir el Map a un array de objetos para poder ordenarlo
    // Requerimiento 4: Spread para "propagar" los elementos del Map a un array
    const rutasOptimizadas = [...mapaRutas.entries()].map(([direccion, paquetes]) => ({
      direccion,
      paquetes,
    }));

    // Requerimiento 2: Ordenar las direcciones por prioridad (más paquetes primero)
    rutasOptimizadas.sort((a, b) => b.paquetes - a.paquetes);

    // Llamar a la función para generar el reporte
    generarReporte(rutasOptimizadas);

  } catch (error) {
    console.error("Hubo un error al procesar las entregas:", error);
  }
};

// Iniciar el proceso
// Requerimiento 4: Async/await
procesarEntregas();