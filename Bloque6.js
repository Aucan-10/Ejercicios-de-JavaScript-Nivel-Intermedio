// PUNTO 23 //
console.log("\n// PUNTO 23 //\n");
let carrito = [];

carrito.push({ id: 1001, nombre: "Gaseosa", precio: 3300 });
carrito.push({ id: 2002, nombre: "Galletitas", precio: 2000 });
carrito.push({ id: 3003, nombre: "Harina 000", precio: 4000 });

console.log([...carrito]);

carrito.pop();

console.log(carrito);

console.log(
  "1- Si bien ambos devuelven la longitud del array, la diferencia entre .push y .unshift() es: El .push(), agrega al elemento al final del array, mientras que el .unshift(), lo agrega al principio"
);
console.log(
  "\n2- Es más conveniente manejar grupos de elementos con datos relacionados entre sí con un array, ya que el código queda mucho más organizado, es mas facíl buscar y encontrar los elementos. Además, mostrar datos en pantalla; es más simple."
);

// PUNTO 24 //
console.log("\n// PUNTO 24 //\n");
productos = [
  { producto: "project zomboid", precio: 14000 },
  { producto: "peak", precio: 5500 },
  { producto: "grounded", precio: 53400 },
];

const precio_real = productos.map((precio_juego) => precio_juego.precio * 1.21);
console.log("El precio con IVA aplicado es: " + precio_real);

console.log(
  "1- La funcion .map(), devuelve un nuevo array en base a otro, cuyos valores pasan por una funcion que los modifica"
);
console.log(
  "2 - La diferencia entre estas funciones es que, aunque ambas recorren la lista y aplican una función a cada valor, .forEach() solo ejecuta la función sin devolver nada, mientras que .map() devuelve un nuevo array con los resultados."
);

// PUNTO 25 //
console.log("\n// PUNTO 25 //\n");

let peliculas = [
  { nombre: "Toy Story", edad_minima: 7 },
  { nombre: "Jurassic World", edad_minima: 13 },
  { nombre: "Deadpool", edad_minima: 18 },
];

const clasificacion_adolescentes = peliculas.filter(
  (pelis) => pelis.edad_minima <= 13
);

console.log(clasificacion_adolescentes);

console.log(
  "1- Cuando ningun elemento de la lista cumple la condicion, el .filter(), devuelve un array vacio\n2- Para simular un buscador, .filter() es la herramienta que permite filtrar el contenido y devolver solo los resultados que coinciden con la búsqueda, descartando lo que no coincide."
);

// PUNTO 26 //
console.log("\n// PUNTO 26 //\n");

let usuarios = [
  { id: 1, nombre: "lucasgamer", email: "lucaselgamerpro@gmail.com" },
  { id: 2, nombre: "aucanr", email: "aucanrusso@gmail.com" },
  { id: 3, nombre: "juam777", email: "juam@gmail.com" },
];

const user_by_id = usuarios.find((usuario) => usuario.id === 3);
console.log(user_by_id);

console.log(
  "1- Si .find() no encuentra ningun elemento, devuelve 'Undefined' \n2- Las funciones se diferencian en que .find(), recorre el array hasta encontrar el primer elemento que cumpla la condicion. En caso de que ninguno cumpla, devuelve 'Undefined'. \nLa funcion .filter(), recorre todo el array, y devuelve una lista con todos los resultados. En el caso de no encontrar nada, devuelve un array vacio."
);

// PUNTO 27 //
console.log("\n// PUNTO 27 //\n");

let productos2 = [
  { nombre: "Fideos", precio: 1500 },
  { nombre: "Paquete convenientemente grande de galletitas", precio: 11000 },
  { nombre: "Gaseosa", precio: 2300 },
];
const precio_elevado = productos2.filter((p) => p.precio >= 10000);
const aplicar_descuento = precio_elevado.map(
  (descuento) => descuento.precio * 0.9
);
console.log("Precio con descuento: $" + aplicar_descuento);

console.log(
  "1- El orden en que se aplican altera el resultado, ya que .map().filter() aplica el descuento a todos los productos y despues filtra los caros. Mientras que .filter().map(), como se realiza en el ejercicio 27, primero filtra los caros, despues, aplica el descuento\n" +
    "2 - Es más conveniente separar las funciones, ya que el código es más fácil de interpretar. Además, .map() trabajaría solo sobre los elementos filtrados y no sobre todo el array, lo que optimiza el tiempo de ejecución. También ayuda a evitar errores lógicos, como el mencionado en el punto 1."
);
