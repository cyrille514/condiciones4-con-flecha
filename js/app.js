//  Array que contiene las palabras ordenadas del 0 al 10
const palabras = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"];

//  Función flecha utilizando if, else if para buscar el número dentro del array
const buscarPalabra = (num) => {
    if (num === 0) {
        return palabras[0];
    } else if (num === 1) {
        return palabras[1];
    } else if (num === 2) {
        return palabras[2];
    } else if (num === 3) {
        return palabras[3];
    } else if (num === 4) {
        return palabras[4];
    } else if (num === 5) {
        return palabras[5];
    } else if (num === 6) {
        return palabras[6];
    } else if (num === 7) {
        return palabras[7];
    } else if (num === 8) {
        return palabras[8];
    } else if (num === 9) {
        return palabras[9];
    } else if (num === 10) {
        return palabras[10];
    } else {
        return "Error";
    }
};

// Función flecha para procesar el formulario, validar y actualizar la pantalla
const procesarNumero = (evento) => {
    // Evitar que la página se reinicie
    evento.preventDefault();

    // Capturar los elementos de la interfaz
    const numeroInput = document.getElementById("numero");
    const resultadoParrafo = document.getElementById("parrafoResultado");

    // Convertir el valor introducido a un número entero
    const numero = parseInt(numeroInput.value, 10);

    // VALIDACIÓN: Comprobar si el número está fuera del rango de 0 a 10
    if (isNaN(numero) || numero < 0 || numero > 10) {
        resultadoParrafo.innerText = "Error: El número introducido debe estar estrictamente entre 0 y 10.";
        resultadoParrafo.className = "mt-6 p-4 rounded-lg text-center font-semibold bg-red-100 text-red-800 border border-red-200 block";
        return; // Detiene la ejecución del programa
    }

    // Obtener la palabra llamando a la función que usa los if / else if y el array
    const numeroEnLetras = buscarPalabra(numero);

    // Mostrar el resultado correcto con estilos de Tailwind
    resultadoParrafo.innerText = `El número introducido es el "${numeroEnLetras}".`;
    resultadoParrafo.className = "mt-6 p-4 rounded-lg text-center font-semibold bg-cyan-100 text-cyan-800 border border-cyan-200 block";
};
