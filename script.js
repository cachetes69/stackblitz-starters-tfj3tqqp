const contadorPantalla = document.getElementById('contador');
const botonSumar = document.getElementById('sumar');
const botonRestablecer = document.getElementById('restablecer');
let contador = 0;

botonSumar.addEventListener('click', () => {
    contador++;
    contadorPantalla.textContent = contador;
});

botonRestablecer.addEventListener('click', () => {
    contador = 0;
    contadorPantalla.textContent = contador;
});