/*
 * ============================================================
 *  EJERCICIO 9 · Reducción de arrays
 *  Tema: reduce · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Dado el array de números [10, 20, 30, 40, 50] (llámalo numeros):
 *
 *   1) Utiliza el método reduce() para obtener la suma total (variable suma).
 *   2) Modifica el código para obtener el producto de todos los números
 *      (variable producto).
 *
 * Muestra con console.log(), en este orden: suma y producto.
 *
 * RESULTADO ESPERADO en la Salida:
 *     150
 *     12000000
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

let numeros = [10, 20, 30, 40, 50];
let suma = numeros.reduce(function (acumulado, numero) {
    return acumulado + numero;
}, 0);
let producto = numeros.reduce(function (acumulado, numero) {
    return acumulado * numero;
}, 1);

console.log(suma);
console.log(producto);

