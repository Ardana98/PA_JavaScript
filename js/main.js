// Función para crear un separador visual en la consola
const separador = (titulo) => {
  console.log(`\n====================================================================`);
  console.log(`=========================  ${titulo}  =========================`);
  console.log(`====================================================================\n`);
};

// ====================================================================
// =========================  ACTIVIDAD 1  ============================
// ====================================================================


separador('ACTIVIDAD 1');

const preguntarCafe = () => {
  console.log('¿Quieres un café?');
};

const darBuenosDias = (callback) => {
  console.log('Buenos días');
  callback(); 
};

darBuenosDias(preguntarCafe);

// ====================================================================
// =========================  FIN ACTIVIDAD 1  ========================
// ====================================================================


// ====================================================================
// =========================  ACTIVIDAD 2  ============================
// ====================================================================


separador('ACTIVIDAD 2');


const operaciones = (a, b, minora, potencias) => {
  const diferencia = a - b;
  const elevado = Math.pow(a, b);
  const mensajeDiferencia = `La diferencia entre ${a} y ${b} es: ${diferencia}`;
  const mensajeElevado = `Elevando ${a} a potencia ${b} se obtiene: ${elevado}`;

  minora(mensajeDiferencia); 
  potencias(mensajeElevado); 
};

operaciones(5, 3,
  (mensaje) => {
    console.log(mensaje); 
  },
  (mensaje) => {
    console.log(mensaje); 
  }
);