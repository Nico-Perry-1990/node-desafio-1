const fs = require('fs');

const registrar = (nombre, edad, tipo, color, enfermedad) => {
    try{
    const citas = JSON.parse(fs.readFileSync('citas.json', 'utf-8'));
    const nuevaCita = {
        nombre,
        edad,
        tipo,
        color,
        enfermedad
    };
    citas.push(nuevaCita);
    fs.writeFileSync('citas.json', JSON.stringify(citas, null, 2));
    console.log("Cita registrada con exito")}
    catch (error){
        console.error("Error fatal al intentar registrar")
    }
};

const leer = () => {
    const citas = JSON.parse(fs.readFileSync('citas.json', 'utf-8'));
    console.log("--- Listado de Citas ---");
    console.table(citas);
};

module.exports = { registrar, leer };