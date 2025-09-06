// PUNTO 28 //
console.log("\n// PUNTO 28 //\n");
let nombre;
do {
  nombre = prompt("Ingrese su nombre (minimo 3 caracts): ");
  if (nombre.length >= 3) {
    console.log("Nombre valido");
  } else {
    console.log("El nombre no es valido");
  }
} while (nombre.length < 3);

// PUNTO 29 //
console.log("\n// PUNTO 29 //\n");
let texto = prompt("Ingrese un texto: ").toLowerCase();
if (texto === "javascript") {
  console.log("¡¡ENCONTRADO!!");
}

// PUNTO 30 //
console.log("\n// PUNTO 30 //\n");
let comentario = prompt("Ingrese su comentario: ").toLowerCase();
let censura = comentario.replaceAll("tonto", "*****");
console.log(censura);

// PUNTO 31 //
console.log("\n// PUNTO 31 //\n");

let fecha = new Date();
console.log(
  "Hoy es " +
    fecha.getDay() +
    "/" +
    (fecha.getMonth() + 1) +
    "/" +
    fecha.getFullYear()
);

// PUNTO 32 //
console.log("\n// PUNTO 32 //\n");

const concierto = new Date("2025-12-20");
const hoy = new Date();

const diferenciaMS = concierto - hoy;
const diasFaltan = Math.ceil(diferenciaMS / (1000 * 60 * 60 * 24));

console.log(`Faltan ${diasFaltan} días para el concierto`);
