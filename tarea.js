// EJERCICIO 1

const nombre = Juan;
const edad = 25;
let ciudad = cochabamba;

// EJERCICIO 2

let texto = hola;
let numero = 1;
let esFalso = false;
let vacio = null;
let indefinido;

// EJERCICIO 3

let texto2 = "1";
let numero2 = Number(texto2);
let string = String(Numero2)

console.log(numero2, string);

// EJERCICIO 4

let a = 10, b = 5;
console.log("Suma:", a + b);
console.log("Resta:", a - b);
console.log("Multiplicación:", a * b);
console.log("División:", a / b);

// EJERCICIO 5

let radio = 5;
let area = Math.PI * Math.pow(radio, 2);
console.log("Área:", area);

// EJERCICIO 6

let num = 13;
if (num % 2 === 0) {
    console.log("Par");
} else {
    console.log("Impar");
}

// EJERCICIO 7

let numero7 = -9;
if (numero7 > 0) {
    console.log("Positivo");
} else if (numero7 < 0) {
    console.log("Negativo");
} else {
    console.log("Cero");
}

// EJERCICIO 8

let edadPersona = 20;
if (edadPersona >= 18) {
    console.log("Mayor de edad");
} else {
    console.log("Menor de edad");
}

// EJERCICIO 9

let dia = 7;
switch (dia) {
    case 1: console.log("Lunes"); break;
    case 2: console.log("Martes"); break;
    case 3: console.log("Miércoles"); break;
    case 4: console.log("Jueves"); break;
    case 5: console.log("Viernes"); break;
    case 6: console.log("Sábado"); break;
    case 7: console.log("Domingo"); break;
    default: console.log("Número inválido");
}

// EJERCICIO 10

let año = 2021;
if ((año % 4 === 0 && año % 100 !== 0) || año % 400 === 0) {
    console.log("Bisiesto");
} else {
    console.log("No bisiesto");
}

// EJERCICIO 11

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// EJERCICIO 12

for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// EJERCICIO 13

let n = 6;
for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
}

// EJERCICIO 14

let suma = 0;
for (let i = 1; i <= 100; i++) {
    suma += i;
}
console.log("Suma total:", suma);

// EJERCICIO 15

let filas = 5;
for (let i = 1; i <= filas; i++) {
    console.log("*".repeat(i));
}

// EJERCICIO 16

let palabra = "mundo";
let contador = 0;
for (let letra of palabra) {
    if ("aeiou".includes(letra)) contador++;
}
console.log("Vocales:", contador);

// EJERCICIO 17

let textoOriginal = "hola";
let invertido = textoOriginal.split("").reverse().join("");
console.log(invertido);

// EJERCICIO 18

let palabra2 = "oruro";
let esPalindromo = palabra2 === palabra2.split("").reverse().join("");
console.log(esPalindromo ? "Es palíndromo" : "No es palíndromo");

// EJERCICIO 19

let frase = "hola mundo desde la consola";
let mayuscula = frase
    .split(" ")
    .map(p => p[0].toUpperCase() + p.slice(1))
    .join(" ");
console.log(mayuscula);

// EJERCICIO 20

let letra = "ejercicio";
let cantidad = letra.trim().split(/\s+/).length;
console.log("Palabras:", cantidad);

// EJERCICIO 21

let numeros = [10, 25, 5, 8, 30];
console.log("Mayor:", Math.max(...numeros));
console.log("Menor:", Math.min(...numeros));

// EJERCICIO 22

let nums = [1, 2, 3, 4, 5];
let total = nums.reduce((a, b) => a + b, 0);
console.log("Suma:", total);

// EJERCICIO 23

let originales = [2, 4, 6];
let dobles = originales.map(num => num * 2);
console.log(dobles);

// EJERCICIO 24

let arrayDuplicados = [1, 2, 2, 3, 4, 4, 5];
let sinDuplicados = [...new Set(arrayDuplicados)];
console.log(sinDuplicados);

// EJERCICIO 25

let desordenados = [5, 3, 8, 1, 2];
let ordenados = desordenados.sort((a, b) => a - b);
console.log(ordenados);
