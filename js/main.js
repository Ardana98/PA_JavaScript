// Función constructora para el objeto 'Paciente'
function Paciente(nombre, edad, rut, diagnostico) {
  // Propiedades definidas con let ( No pueden ser modificadas directamente)
  let _nombre = nombre;
  let _edad = edad;
  let _rut = rut;
  let _diagnostico = diagnostico;

  // Implementación de Getters y Setters
  this.getNombre = function() {
    return _nombre;
  };

  this.setNombre = function(nuevoNombre) {
    _nombre = nuevoNombre;
  };

  this.getEdad = function() {
    return _edad;
  };

  this.setEdad = function(nuevaEdad) {
    _edad = nuevaEdad;
  };

  this.getRut = function() {
    return _rut;
  };

  this.setRut = function(nuevoRut) {
    _rut = nuevoRut;
  };

  this.getDiagnostico = function() {
    return _diagnostico;
  };

  this.setDiagnostico = function(nuevoDiagnostico) {
    _diagnostico = nuevoDiagnostico;
  };
}

// Función constructora para el objeto 'Consultorio'
function Consultorio(nombre) {
  this.nombre = nombre;
  this.pacientes = []; // Array vacío para almacenar las instancias de Paciente
}

// Método en el 'prototype' de Consultorio para agregar y mostrar pacientes
Consultorio.prototype.agregarPaciente = function(paciente) {
  this.pacientes.push(paciente);
};

Consultorio.prototype.mostrarTodosLosPacientes = function() {
  console.log(`--- Listado de Pacientes del Consultorio: ${this.nombre} ---`);
  this.pacientes.forEach((paciente) => {
    console.log("Nombre:", paciente.getNombre());
    console.log("Edad:", paciente.getEdad());
    console.log("RUT:", paciente.getRut());
    console.log("Diagnóstico:", paciente.getDiagnostico());
    console.log("------------------------");
  });
};

Consultorio.prototype.buscarPorNombre = function(nombreABuscar) {
  console.log(`--- Buscando paciente por nombre: "${nombreABuscar}" ---`);
  const pacienteEncontrado = this.pacientes.find(
    (paciente) => paciente.getNombre().toLowerCase() === nombreABuscar.toLowerCase()
  );

  if (pacienteEncontrado) {
    console.log("Paciente Encontrado:");
    console.log("Nombre:", pacienteEncontrado.getNombre());
    console.log("Edad:", pacienteEncontrado.getEdad());
    console.log("RUT:", pacienteEncontrado.getRut());
    console.log("Diagnóstico:", pacienteEncontrado.getDiagnostico());
  } else {
    console.log(`No se encontró ningún paciente con el nombre "${nombreABuscar}".`);
  }
};


// Instanciar los objetos y probar la funcionalidad

// Creo una instancia del consultorio
const miConsultorio = new Consultorio("Clínica del Valle");

// Creo instancias de pacientes
const paciente1 = new Paciente("Juan", 35, "12345678-9", "Dolor de cabeza");
const paciente2 = new Paciente("Maria", 28, "98765432-1", "Fractura de tobillo");
const paciente3 = new Paciente("Carlos", 45, "11223344-5", "Hipertensión arterial");

// Agregar los pacientes al consultorio
miConsultorio.agregarPaciente(paciente1);
miConsultorio.agregarPaciente(paciente2);
miConsultorio.agregarPaciente(paciente3);

// Mostrar todos los pacientes
miConsultorio.mostrarTodosLosPacientes();

// Buscar un paciente por nombre (el método ignora mayúsculas/minúsculas)
miConsultorio.buscarPorNombre("maria");

// Buscar un paciente que no existe
miConsultorio.buscarPorNombre("Pedro");

// Modificar el diagnóstico de un paciente utilizando un setter
paciente1.setDiagnostico("Migraña crónica");
console.log("\n--- Diagnóstico de Juan ha sido actualizado ---");
console.log("Nuevo diagnóstico de Juan:", paciente1.getDiagnostico());