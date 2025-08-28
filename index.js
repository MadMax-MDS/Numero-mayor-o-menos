let num1 = 19;
let num2 = 14;
let num3 = 24;
let num4 = 22;

if (num1 > num2 && num1 > num3 && num1 > num4) {
    console.log("El primer numero " + num1 + " es el mayor.");
} else if (num2 > num1 && num2 > num3 && num2 > num4) {
    console.log("El segundo numero " + num2 + " es el mayor.");
} else if (num3 > num1 && num3 > num2 && num3 > num4) {
    console.log("El tercer numero " + num3 + " es el mayor.");
} else if (num4 > num1 && num4 > num2 && num4 > num3) {
    console.log("El cuarto numero " + num4 + " es el mayor.");
}


if (num1 < num2 && num1 < num3 && num1 < num4) {
    console.log("El primer numero " + num1 + " es el menor.");
} else if (num2 < num1 && num2 < num3 && num2 < num4) {
    console.log("El segundo numero " + num2 + " es el menor.");
} else if (num3 < num1 && num3 < num2 && num3 < num4) {
    console.log("El tercer numero " + num3 + " es el menor.");
} else if (num4 < num1 && num4 < num2 && num4 < num3) {
    console.log("El cuarto numero " + num4 + " es el menor.");
}