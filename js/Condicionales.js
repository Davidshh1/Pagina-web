let edad = prompt("Ingrese su edad:");

if (edad >= 18) {
    console.log("Mayor de edad");
} else {
    console.log("Menor de edad");
}

let numero = prompt("Ingrese un número:");

if (numero >= 0) {
    console.log("El número es positivo");
} else {
    console.log("El número es negativo");
}

let numero1 = prompt("Ingrese el primer número:");
let numero2 = prompt("Ingrese el segundo número:");

if (numero1 > numero2) {
    console.log("El primer número es mayor");
} else if (numero2 > numero1) {
    console.log("El segundo número es mayor");
} else {
    console.log("Los dos números son iguales");
}

let nota = prompt("Ingrese la nota del estudiante:");

if (nota >= 3.0) {
    console.log("El estudiante aprobó");
} else {
    console.log("El estudiante no aprobó");
}