// =========================================
// NAVEGACIÓN SISTEMA (CORREGIDO)
// =========================================
function showScreen(screenId) {
    // Esconder todas las pantallas activas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    
    // Mostrar la pantalla seleccionada
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.remove('hidden');
    }
    
    // Limpiar cualquier temporizador activo al cambiar de pantalla
    clearInterval(gameTimer);
}

// =========================================
// VARIABLES GLOBALES
// =========================================
let gameTimer;
let hgWords = [
    "LAVAR", "PLANCHAR", "LIMPIAR", "COCINAR", "BARRER", "FREGAR", "ORDENAR", "COSER", "BORDAR",
    "SARTEN", "OLLA", "PLATOS", "VASOS", "CUCHILLO", "TENEDOR", "CUCHARA",
    "ESCOBA", "TRAPO", "SPRAI", "CLORO", "DESINFECTANTE", "ASPIRADORA",
    "JABON", "CHAMPU", "TOALLA", "CEPILLO", "DENTIFRICO",
    "SABANA", "ALMOHADA", "COBIJA", "COLCHON", "ARMARIO"
];
let hgCurrentWord = "";
let hgGuessedLetters = [];
let hgMistakes = 0;

// =========================================
// JUEGO: AHORCADO
// =========================================
function startHangman(difficulty) {
    // Cambiar vista del lobby al área de juego
    document.getElementById('hg-lobby').classList.add('hidden');
    document.getElementById('hg-area').classList.remove('hidden');
    
    // Reiniciar variables de juego
    hgCurrentWord = hgWords[Math.floor(Math.random() * hgWords.length)];
    hgGuessedLetters = [];
    hgMistakes = 0;
    
    // Ocultar todas las partes del cuerpo del SVG
    document.querySelectorAll('.hg-part').forEach(part => part.classList.add('hidden'));
    
    // Configurar tiempo según dificultad
    let seconds = difficulty === 'facil' ? 60 : (difficulty === 'medio' ? 40 : 20);
    
    // Iniciar temporizador
    startTimer(seconds, 'hg-timer', () => {
        alert("¡Tiempo agotado! ⏳ La palabra era: " + hgCurrentWord);
        hgGameOver();
    });
    
    updateHgDisplay();
    renderHgKeyboard();
}

function updateHgDisplay() {
    // Crear el texto con guiones bajos y letras adivinadas
    let display = hgCurrentWord.split("").map(letter => hgGuessedLetters.includes(letter) ? letter : "_").join(" ");
    document.getElementById('hg-word-display').innerText = display;
    
    // Comprobar si ganó
    if (!display.includes("_")) {
        clearInterval(gameTimer);
        alert("¡Felicidades! 🎉 Adivinaste la palabra.");
        hgGameOver();
    }
}

function renderHgKeyboard() {
    const keyboard = document.getElementById('hg-keyboard');
    keyboard.innerHTML = ""; // Limpiar teclado anterior
    
    const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    letras.split("").forEach(letter => {
        const btn = document.createElement("button");
        btn.innerText = letter;
        btn.className = "letter-btn";
        btn.onclick = () => {
            btn.disabled = true; // Desactivar botón pulsado
            
            if (hgCurrentWord.includes(letter)) {
                hgGuessedLetters.push(letter);
                updateHgDisplay();
            } else {
                hgMistakes++;
                showNextBodyPart();
            }
        };
        keyboard.appendChild(btn);
    });
}

function showNextBodyPart() {
    const parts = ["head", "body", "l-arm", "r-arm", "l-leg", "r-leg"];
    if (hgMistakes <= 6) {
        document.getElementById(parts[hgMistakes - 1]).classList.remove('hidden');
    }
    
    if (hgMistakes === 6) {
        clearInterval(gameTimer);
        alert("¡Oh no! Perdiste. 😵 La palabra era: " + hgCurrentWord);
        hgGameOver();
    }
}

function hgGameOver() {
    // Regresar al lobby del ahorcado
    document.getElementById('hg-lobby').classList.remove('hidden');
    document.getElementById('hg-area').classList.add('hidden');
}

// =========================================
// JUEGO: PÁRAME LA MANO
// =========================================
function startTuttiFrutti(difficulty) {
    document.getElementById('tf-lobby').classList.add('hidden');
    document.getElementById('tf-area').classList.remove('hidden');
    
    // Elegir letra aleatoria
    const letras = "ABCDEGHJKLMNPRSTV";
    document.getElementById('tf-letter').innerText = letras[Math.floor(Math.random() * letras.length)];
    
    // Limpiar todos los campos de entrada y desbloquearlos
    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById('tf-' + i);
        if (input) {
            input.value = "";
            input.disabled = false;
        }
    }
    
    // Configurar tiempo según dificultad
    let seconds = difficulty === 'facil' ? 90 : (difficulty === 'medio' ? 60 : 30);
    
    // Iniciar temporizador
    startTimer(seconds, 'tf-timer', () => {
        tfStop(); // Llamar a stop automáticamente cuando acabe el tiempo
    });
}

function tfStop() {
    clearInterval(gameTimer);
    
    // Bloquear campos para que no puedan escribir más
    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById('tf-' + i);
        if (input) input.disabled = true;
    }
    
    alert("¡PÁRAME LA MANO! ✋ Revisa tus respuestas.");
    
    // Regresar al lobby después de un momento
    setTimeout(() => {
        document.getElementById('tf-lobby').classList.remove('hidden');
        document.getElementById('tf-area').classList.add('hidden');
    }, 2000);
}

// =========================================
// UTILIDAD: TEMPORIZADOR GENÉRICO
// =========================================
function startTimer(seconds, displayId, onTimeout) {
    let timeLeft = seconds;
    const display = document.getElementById(displayId);
    display.innerText = timeLeft;
    
    clearInterval(gameTimer); // Asegurar que no haya otro timer corriendo
    
    gameTimer = setInterval(() => {
        timeLeft--;
        display.innerText = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(gameTimer);
            onTimeout();
        }
    }, 1000);
}