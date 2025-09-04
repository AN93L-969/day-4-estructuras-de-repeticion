let numeroSecreto = Math.floor(Math.random() * 11); // Número aleatorio entre 0 y 10
let maxIntentos = 1; // Número máximo de intentos es 3.

while (maxIntentos <= 3) {
    
    let intento = parseInt(prompt("Adivina el número secreto (entre 0 y 10):"));

    if (intento === numeroSecreto) {
        alert("Felicidades! adivinaste el número secreto: " + intento);
        maxIntentos = 5; // Salir del bucle
    } else {
        alert("Número incorrecto. Inténtalo de nuevo.");
        maxIntentos ++;
    }

    if (maxIntentos === 4) {
        alert(`Lo siento, agotaste tus intentos, el número secreto era: ${numeroSecreto}`);
    }
}