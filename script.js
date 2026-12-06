
/* =====================================================
   PARÍS ROMÁNTICO - MOTOR DE ANIMACIÓN PIXEL ART
   ===================================================== */


/* =====================================================
   1. CONFIGURACIÓN PERSONALIZADA
   ===================================================== */

// CAMBIA AQUÍ EL MENSAJE DEL PERSONAJE

const mensaje =
    "Hay lugares hermosos en el mundo, pero cualquier lugar se vuelve especial cuando lo comparto contigo.";


// Tiempo antes de mostrar el diálogo

const tiempoMensaje = 5500;

// Velocidad de navegación

const velocidadNavegacion = 24;

// Velocidad de escritura del mensaje

const velocidadEscritura = 38;


/* =====================================================
   2. ELEMENTOS HTML
   ===================================================== */

const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

const scene = document.getElementById("scene");

const speechBubble = document.getElementById("speechBubble");

const dialogueText = document.getElementById("dialogueText");

const startButton = document.getElementById("startButton");

const resetButton = document.getElementById("resetButton");

const status = document.getElementById("status");


/* =====================================================
   3. CONFIGURACIÓN DEL CANVAS
   ===================================================== */

const WIDTH = 640;
const HEIGHT = 360;

const WORLD_WIDTH = 1280;

ctx.imageSmoothingEnabled = false;


/* =====================================================
   4. VARIABLES DE ANIMACIÓN
   ===================================================== */

let running = false;

let landscapeOffset = 0;

let waterOffset = 0;

let boatTime = 0;

let lastFrame = 0;

let messageTimer = null;

let typingTimer = null;

let animationFrame = null;

let typingIndex = 0;


/* =====================================================
   5. FUNCIONES GRÁFICAS
   ===================================================== */

// Dibujar rectángulos pixelados

function pixel(x, y, width, height, color) {

    ctx.fillStyle = color;

    ctx.fillRect(
        Math.round(x),
        Math.round(y),
        Math.round(width),
        Math.round(height)
    );

}


// Dibujar polígonos

function polygon(points, color) {

    ctx.fillStyle = color;

    ctx.beginPath();

    ctx.moveTo(points[0][0], points[0][1]);

    for (let i = 1; i < points.length; i++) {

        ctx.lineTo(points[i][0], points[i][1]);

    }

    ctx.closePath();

    ctx.fill();

}


// Dibujar líneas

function line(x1, y1, x2, y2, color, thickness = 2) {

    ctx.strokeStyle = color;

    ctx.lineWidth = thickness;

    ctx.lineCap = "square";

    ctx.beginPath();

    ctx.moveTo(x1, y1);

    ctx.lineTo(x2, y2);

    ctx.stroke();

}


/* =====================================================
   6. CIELO Y ESTRELLAS
   ===================================================== */

const stars = [];

for (let i = 0; i < 65; i++) {

    stars.push({

        x: (i * 97 + 31) % WIDTH,

        y: 12 + ((i * 53 + 17) % 135),

        size: i % 7 === 0 ? 3 : 2,

        phase: i * 0.7

    });

}


function drawSky(time) {

    // Fondo nocturno

    pixel(0, 0, WIDTH, HEIGHT, "#19243F");

    // Gradación mediante bandas de color

    pixel(0, 0, WIDTH, 95, "#222D4B");

    pixel(0, 95, WIDTH, 65, "#29344F");

    pixel(0, 160, WIDTH, 100, "#303A55");


    // Luna

    pixel(78, 47, 43, 43, "#FFE5AE");

    pixel(82, 43, 35, 4, "#FFE5AE");

    pixel(72, 51, 5, 35, "#FFE5AE");

    // Pequeño brillo lunar

    pixel(86, 53, 3, 3, "#FFF4D4");


    // Estrellas

    stars.forEach(star => {

        const brightness =
            Math.sin(time * 0.001 + star.phase);

        const color =
            brightness > 0
                ? "#FFE9B5"
                : "#C4B8A0";

        pixel(
            star.x,
            star.y,
            star.size,
            star.size,
            color
        );

    });

}


/* =====================================================
   7. EDIFICIOS PARISINOS
   ===================================================== */

function drawBuilding(x, y, width, height, variant = 0) {

    const roofColors = [
        "#514765",
        "#66566B",
        "#46415D"
    ];

    // Sombra del edificio

    pixel(
        x + 5,
        y + 5,
        width,
        height,
        "#202941"
    );

    // Fachada

    pixel(
        x,
        y,
        width,
        height,
        "#45435F"
    );

    pixel(
        x + 4,
        y + 4,
        width - 8,
        height - 8,
        "#353B58"
    );

    // Techo parisino

    pixel(
        x - 4,
        y - 7,
        width + 8,
        9,
        roofColors[variant % 3]
    );

    // Ventanas

    const windowWidth = 5;
    const windowHeight = 9;

    for (
        let wx = x + 10;
        wx < x + width - 8;
        wx += 17
    ) {

        for (
            let wy = y + 13;
            wy < y + height - 10;
            wy += 20
        ) {

            // Alternar luces encendidas y apagadas

            const seed =
                Math.floor(wx * 3 + wy * 7 + variant * 13);

            const lit = seed % 5 !== 0;

            if (lit) {

                pixel(
                    wx,
                    wy,
                    windowWidth,
                    windowHeight,
                    "#F6CB82"
                );

                pixel(
                    wx + 1,
                    wy + 1,
                    2,
                    2,
                    "#FFF0B8"
                );

            } else {

                pixel(
                    wx,
                    wy,
                    windowWidth,
                    windowHeight,
                    "#262E49"
                );

            }

        }

    }

    // Detalles de fachada

    pixel(x, y + height - 5, width, 5, "#252D47");

}


function drawCity(baseX) {

    // Edificios de diferentes alturas

    drawBuilding(baseX + 0, 175, 95, 90, 0);

    drawBuilding(baseX + 105, 145, 85, 120, 1);

    drawBuilding(baseX + 205, 183, 80, 82, 2);

    drawBuilding(baseX + 300, 160, 105, 105, 0);

    drawBuilding(baseX + 420, 180, 75, 85, 1);

    drawBuilding(baseX + 505, 135, 95, 130, 2);

    drawBuilding(baseX + 610, 175, 100, 90, 1);

    drawBuilding(baseX + 735, 150, 90, 115, 0);

    drawBuilding(baseX + 845, 183, 90, 82, 2);

    drawBuilding(baseX + 950, 145, 100, 120, 1);

    drawBuilding(baseX + 1070, 170, 100, 95, 0);


    // Techos inclinados y chimeneas

    pixel(baseX + 115, 130, 6, 15, "#756273");

    pixel(baseX + 124, 134, 6, 11, "#756273");

    pixel(baseX + 750, 135, 7, 15, "#756273");

    pixel(baseX + 760, 139, 6, 11, "#756273");

}


/* =====================================================
   8. TORRE EIFFEL
   ===================================================== */

function drawEiffel(x, baseY) {

    const gold = "#E8B76F";

    const shadow = "#A87952";

    // Sombra

    polygon([

        [x - 40, baseY],

        [x, baseY - 175],

        [x + 40, baseY],

        [x + 32, baseY],

        [x, baseY - 120],

        [x - 32, baseY]

    ], shadow);


    // Estructura exterior

    line(x, baseY - 175, x - 42, baseY, gold, 5);

    line(x, baseY - 175, x + 42, baseY, gold, 5);


    // Plataforma inferior

    line(x - 34, baseY - 48, x + 34, baseY - 48, gold, 5);

    // Plataforma central

    line(x - 23, baseY - 108, x + 23, baseY - 108, gold, 4);


    // Torre central

    line(x, baseY - 175, x, baseY, "#F5D08E", 4);


    // Estructura cruzada

    line(x - 35, baseY - 48, x + 30, baseY - 108, gold, 3);

    line(x + 35, baseY - 48, x - 30, baseY - 108, gold, 3);

    line(x - 24, baseY - 108, x + 20, baseY - 150, gold, 3);

    line(x + 24, baseY - 108, x - 20, baseY - 150, gold, 3);


    // Detalles de iluminación

    pixel(x - 3, baseY - 180, 6, 9, "#FFE9B1");

    pixel(x - 45, baseY - 4, 90, 5, "#D8A56A");

    pixel(x - 5, baseY - 110, 10, 5, "#FFD98E");

    pixel(x - 4, baseY - 50, 8, 5, "#FFD98E");

}


/* =====================================================
   9. PUENTE PARISINO
   ===================================================== */

function drawBridge(x) {

    // Base del puente

    pixel(x, 245, 200, 13, "#827064");

    pixel(x, 258, 200, 5, "#C49B72");


    // Arco del puente

    polygon([

        [x + 20, 250],

        [x + 35, 260],

        [x + 55, 272],

        [x + 145, 272],

        [x + 165, 260],

        [x + 180, 250],

        [x + 180, 258],

        [x + 155, 270],

        [x + 45, 270],

        [x + 20, 258]

    ], "#A88A6D");


    // Faroles

    [25, 75, 130, 175].forEach(position => {

        pixel(x + position, 222, 4, 24, "#594C4C");

        pixel(x + position - 3, 217, 10, 7, "#FFD58C");

        pixel(x + position - 1, 219, 6, 3, "#FFF1BC");

    });

}


/* =====================================================
   10. ÁRBOLES
   ===================================================== */

function drawTree(x, y) {

    // Tronco

    pixel(x + 12, y + 22, 9, 40, "#674633");

    pixel(x + 15, y + 22, 3, 40, "#936343");


    // Copa

    pixel(x + 2, y + 5, 30, 23, "#285847");

    pixel(x - 3, y + 10, 12, 15, "#356C53");

    pixel(x + 22, y + 8, 13, 18, "#356C53");

    pixel(x + 5, y, 22, 12, "#497C5A");


    // Iluminación

    pixel(x + 7, y + 5, 5, 4, "#72A36D");

    pixel(x + 22, y + 12, 4, 4, "#6A9A65");

}


/* =====================================================
   11. PAISAJE COMPLETO
   ===================================================== */

function drawLandscape() {

    // Dos copias para mantener continuidad

    for (let pass = 0; pass < 2; pass++) {

        const base =
            pass * WORLD_WIDTH - landscapeOffset;


        // Ciudad

        drawCity(base);


        // Torre Eiffel

        drawEiffel(base + 250, 266);


        // Puente

        drawBridge(base + 790);


        // Vegetación

        drawTree(base + 80, 215);

        drawTree(base + 365, 215);

        drawTree(base + 690, 215);

        drawTree(base + 1110, 215);


        // Orilla

        pixel(base, 265, WORLD_WIDTH, 7, "#B28A64");

        pixel(base, 272, WORLD_WIDTH, 8, "#63536A");

        pixel(base, 280, WORLD_WIDTH, 3, "#9A7558");

    }

}


/* =====================================================
   12. RÍO SENA
   ===================================================== */

function drawWater(time) {

    // Agua principal

    pixel(0, 283, WIDTH, 77, "#183451");

    pixel(0, 283, WIDTH, 4, "#365A7C");


    // Textura móvil

    for (let row = 0; row < 5; row++) {

        const y = 295 + row * 14;

        const shift =
            (waterOffset * (0.55 + row * 0.12)) % 100;


        for (let x = -100; x < WIDTH + 100; x += 100) {

            const position = x - shift;

            const length = 15 + ((x + row * 19) % 25 + 25) % 25;

            pixel(
                position,
                y,
                length,
                3,
                row % 2 === 0 ? "#416A8C" : "#294F71"
            );

        }

    }


    // Reflejos dorados de la ciudad

    for (let i = 0; i < 13; i++) {

        const x =
            ((i * 83 - waterOffset * 0.8) % WIDTH + WIDTH) % WIDTH;

        const y = 290 + ((i * 17) % 65);

        pixel(
            x,
            y,
            9 + (i % 4) * 3,
            2,
            "#A88B70"
        );

    }


    // Destellos

    for (let i = 0; i < 8; i++) {

        const x = (i * 91 + time * 0.008) % WIDTH;

        const y = 310 + (i * 11) % 40;

        pixel(x, y, 3, 2, "#9DB9CF");

    }

}


/* =====================================================
   13. VELERO
   ===================================================== */

function drawSailboat(time) {

    const bob =
        Math.sin(time * 0.0018) * 2;


    ctx.save();

    ctx.translate(0, bob);


    // SOMBRA DEL VELERO

    pixel(340, 326, 260, 5, "#10263D");


    // MÁSTIL

    pixel(466, 82, 5, 201, "#A98B68");

    pixel(467, 82, 2, 201, "#E2C9A0");


    // VELA TRASERA

    polygon([

        [463, 88],

        [463, 267],

        [405, 267]

    ], "#D7C7A8");

    polygon([

        [458, 112],

        [458, 250],

        [420, 250]

    ], "#F0DFBF");


    // SOMBRA DE VELA

    line(460, 100, 411, 264, "#A9987B", 2);


    // VELA DELANTERA

    polygon([

        [475, 110],

        [475, 267],

        [557, 267]

    ], "#F1E3C7");

    polygon([

        [480, 135],

        [480, 250],

        [545, 250]

    ], "#E6D5B3");


    // COSTURAS

    line(476, 130, 476, 260, "#B9A783", 2);

    line(482, 150, 551, 264, "#C4B18D", 2);


    // CUERDAS

    line(466, 82, 404, 267, "#C1A57D", 2);

    line(466, 82, 560, 267, "#C1A57D", 2);


    // CUERPO DE LA PAREJA

    drawCouple(time);


    // CUBIERTA DEL VELERO

    polygon([

        [350, 269],

        [590, 269],

        [566, 320],

        [380, 320]

    ], "#A96945");


    // BORDE SUPERIOR

    polygon([

        [343, 267],

        [596, 267],

        [590, 278],

        [350, 278]

    ], "#D6A06C");


    // SOMBRA INFERIOR

    polygon([

        [380, 320],

        [566, 320],

        [559, 327],

        [389, 327]

    ], "#70452F");


    // LÍNEA DECORATIVA

    line(375, 294, 565, 294, "#D69C69", 3);


    // PROA Y POPA

    pixel(343, 267, 10, 6, "#F0C28A");

    pixel(586, 267, 10, 6, "#F0C28A");


    // DETALLES DE MADERA

    pixel(395, 305, 8, 3, "#C58A5C");

    pixel(525, 305, 10, 3, "#C58A5C");


    ctx.restore();

}


/* =====================================================
   14. PERSONAJES
   ===================================================== */

function drawCouple(time) {

    const bob =
        Math.sin(time * 0.0018) * 2;


    ctx.save();

    ctx.translate(0, bob);


    /* MUJER */


    // Cabello posterior

    pixel(406, 205, 31, 35, "#54332F");

    pixel(410, 199, 25, 9, "#54332F");

    pixel(402, 211, 7, 23, "#704039");

    pixel(430, 209, 7, 27, "#704039");


    // Rostro

    pixel(410, 207, 25, 27, "#F2C09E");

    pixel(407, 213, 5, 15, "#E9AD8C");

    pixel(435, 214, 4, 13, "#E9AD8C");


    // Flequillo

    pixel(410, 203, 25, 6, "#54332F");

    pixel(414, 207, 6, 5, "#54332F");

    pixel(429, 205, 6, 5, "#54332F");


    // Ojos

    pixel(415, 216, 3, 3, "#44312F");

    pixel(428, 216, 3, 3, "#44312F");


    // Nariz

    pixel(423, 221, 2, 3, "#D99478");


    // Sonrisa

    pixel(418, 227, 3, 2, "#A95E62");

    pixel(421, 229, 6, 2, "#A95E62");

    pixel(427, 227, 3, 2, "#A95E62");


    // Cuello

    pixel(417, 232, 11, 8, "#E7AF8E");


    // Vestido

    polygon([

        [407, 239],

        [435, 239],

        [451, 274],

        [393, 274]

    ], "#C65F8A");


    // Sombras del vestido

    pixel(397, 250, 7, 19, "#A74773");

    pixel(435, 247, 7, 22, "#E58CAC");


    // Manga

    pixel(435, 242, 12, 12, "#D9789D");


    /* HOMBRE */


    // Cabello

    pixel(451, 204, 30, 14, "#302B35");

    pixel(455, 199, 23, 7, "#302B35");

    pixel(449, 210, 5, 13, "#302B35");


    // Rostro

    pixel(453, 208, 25, 27, "#E8B58E");

    pixel(450, 215, 5, 12, "#DCA27D");

    pixel(476, 215, 4, 11, "#DCA27D");


    // Flequillo

    pixel(453, 204, 25, 6, "#302B35");

    pixel(464, 208, 8, 4, "#302B35");


    // Ojos

    pixel(459, 218, 3, 3, "#40302E");

    pixel(472, 218, 3, 3, "#40302E");


    // Nariz

    pixel(466, 222, 2, 3, "#C98C70");


    // Sonrisa

    pixel(463, 229, 3, 2, "#A95E62");

    pixel(466, 231, 5, 2, "#A95E62");

    pixel(471, 229, 3, 2, "#A95E62");


    // Cuello

    pixel(462, 234, 11, 7, "#DDA986");


    // Camisa

    polygon([

        [451, 239],

        [478, 239],

        [492, 274],

        [440, 274]

    ], "#405F8D");


    // Sombras de camisa

    pixel(444, 248, 8, 23, "#30486E");

    pixel(479, 248, 7, 20, "#5876A2");


    // Brazo del hombre

    pixel(444, 245, 17, 7, "#E8B58E");

    pixel(438, 241, 9, 7, "#E8B58E");


    // Brazo de la mujer

    pixel(434, 243, 14, 6, "#F2C09E");

    pixel(444, 242, 8, 7, "#F2C09E");


    // Manos juntas

    pixel(445, 240, 9, 6, "#F2C09E");


    ctx.restore();

}


/* =====================================================
   15. DIBUJAR TODA LA ESCENA
   ===================================================== */

function drawScene(time = 0) {

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Cielo

    drawSky(time);


    // Paisaje

    drawLandscape();


    // Agua

    drawWater(time);


    // Velero y pareja

    drawSailboat(time);

}


/* =====================================================
   16. MOTOR DE ANIMACIÓN
   ===================================================== */

function animate(timestamp) {

    if (!running) return;


    const deltaTime = lastFrame
        ? Math.min((timestamp - lastFrame) / 1000, 0.05)
        : 0;

    lastFrame = timestamp;


    // Desplazamiento del paisaje

    landscapeOffset +=
        velocidadNavegacion * deltaTime;

    landscapeOffset %= WORLD_WIDTH;


    // Desplazamiento del agua

    waterOffset +=
        38 * deltaTime;

    waterOffset %= 640;


    // Actualizar escenario

    boatTime = timestamp;

    drawScene(timestamp);


    // Siguiente fotograma

    animationFrame = requestAnimationFrame(animate);

}


/* =====================================================
   17. ESCRITURA DEL MENSAJE
   ===================================================== */

function showMessage() {

    dialogueText.textContent = "";

    typingIndex = 0;

    speechBubble.classList.add("show");


    typingTimer = setInterval(() => {

        if (typingIndex < mensaje.length) {

            dialogueText.textContent += mensaje.charAt(typingIndex);

            typingIndex++;

        } else {

            clearInterval(typingTimer);

            typingTimer = null;

        }

    }, velocidadEscritura);


}


/* =====================================================
   18. INICIAR EL VIAJE
   ===================================================== */

function startExperience() {

    if (running) return;


    if (mensaje.trim() === "") {

        status.textContent =
            "Primero debes escribir un mensaje en script.js.";

        return;

    }


    running = true;

    lastFrame = 0;


    // Ocultar diálogo anterior

    speechBubble.classList.remove("show");

    dialogueText.textContent = "";


    // Iniciar animación

    startButton.disabled = true;

    startButton.textContent = "Navegando por París ♥";

    status.textContent =
        "El velero comienza su recorrido por el Sena...";


    // Iniciar motor gráfico

    animationFrame = requestAnimationFrame(animate);


    // Preparar aparición del mensaje

    messageTimer = setTimeout(() => {

        showMessage();

        status.textContent =
            "Un mensaje desde el corazón ♥";

    }, tiempoMensaje);

}


/* =====================================================
   19. REINICIAR EL VIAJE
   ===================================================== */

function resetExperience() {

    running = false;


    // Cancelar animación

    if (animationFrame !== null) {

        cancelAnimationFrame(animationFrame);

        animationFrame = null;

    }


    // Cancelar temporizadores

    clearTimeout(messageTimer);

    clearInterval(typingTimer);

    messageTimer = null;

    typingTimer = null;


    // Restablecer escenario

    landscapeOffset = 0;

    waterOffset = 0;

    boatTime = 0;

    lastFrame = 0;


    // Ocultar diálogo

    speechBubble.classList.remove("show");

    dialogueText.textContent = "";


    // Restaurar botones

    startButton.disabled = false;

    startButton.textContent = "Comenzar viaje ♥";


    // Restaurar estado

    status.textContent =
        "Esperando el comienzo del viaje...";


    // Dibujar escenario inicial

    drawScene(0);

}


/* =====================================================
   20. EVENTOS
   ===================================================== */

startButton.addEventListener(
    "click",
    startExperience
);

resetButton.addEventListener(
    "click",
    resetExperience
);


/* =====================================================
   21. PRIMER DIBUJO
   ===================================================== */

// Mostrar París antes de comenzar

drawScene(0);
