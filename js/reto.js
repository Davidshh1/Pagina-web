let nombre = prompt("Ingrese el nombre del estudiante:");
let edad = parseInt(prompt("Ingrese la edad:"));

let nota1 = parseFloat(prompt("Ingrese la primera nota:"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota:"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota:"));

let promedio = (nota1 + nota2 + nota3) / 3;

console.log("Nombre del estudiante: " + nombre);
console.log("Promedio: " + promedio.toFixed(2));

if (promedio >= 3.0) {
    console.log("Aprobó");
} else {
    console.log("Reprobó");
}

if (edad >= 18) {
    console.log("Mayor de edad");
} else {
    console.log("Menor de edad");
}