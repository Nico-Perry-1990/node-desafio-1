const { registrar, leer } = require('./operaciones');

const [accion, nombre, edad, tipo, color, enfermedad] = process.argv.slice(2);

if (accion === "registrar") {
    if (!nombre || !edad || !tipo || !color || !enfermedad){
        console.error("Error: faltan datos para realizar el registro.");
    } else {
        registrar(nombre, edad, tipo, color, enfermedad);
    }
} else if (accion === "leer") {
    leer();
} else {
    console.log("Accion no reconocida: utiliza 'registrar' o 'leer'")
}
