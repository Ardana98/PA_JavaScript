
function obtenerUsuarioCallback(callback) {
  // Simulo una demora de 2 segundos (como una petición a un servidor)
  setTimeout(() => {
    const usuario = {
      nombre: "Ana Martínez",
      correo: "ana.martinez@ejemplo.com",
      ciudad: "Valparaíso"
    };
    // Llamamos al callback y le pasamos el objeto 'usuario' como argumento
    callback(usuario);
  }, 2000); 
}


function imprimirDatosUsuario(datos) {
  console.log("--- Usando Callbacks ---");
  console.log(`Nombre: ${datos.nombre}`);
  console.log(`Correo: ${datos.correo}`);
}


obtenerUsuarioCallback(imprimirDatosUsuario);


// Requerimiento : Crear la función que retorna una Promise
function obtenerUsuarioPromesa() {
  return new Promise((resolve, reject) => {
   
    setTimeout(() => {
      const usuario = {
        nombre: "Carlos Sánchez",
        correo: "carlos.sanchez@ejemplo.com",
        ciudad: "Concepción"
      };
      
      resolve(usuario);
    }, 2000);
  });
}

// Requerimiento : Consumir la promesa con .then() y .catch()
console.log("\n--- Usando Promesas ---");
obtenerUsuarioPromesa()
  .then(usuario => {
    console.log(`Nombre: ${usuario.nombre}`);
    console.log(`Ciudad: ${usuario.ciudad}`);
  })
  .catch(error => {
    
    console.error("Hubo un error al obtener los datos:", error);
  });


  // Requerimiento: Implementar la función async

async function obtenerUsuarioAsync() {
  try {
    console.log("\n--- Usando Async/Await ---");
    // El 'await' pausa la ejecución hasta que la promesa se resuelva
    const usuario = await obtenerUsuarioPromesa();

    // Requerimiento : Mostrar todos los datos en consola
    console.log("Datos de usuario obtenidos con éxito:");
    console.log(usuario);
    
  } catch (error) {
    // El 'try...catch' maneja el rechazo de la promesa de forma elegante
    console.error("Hubo un error al obtener los datos:", error);
  }
}


obtenerUsuarioAsync();