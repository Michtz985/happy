// ==========================================
// ELEMENTOS
// ==========================================

const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const openGift = document.getElementById("openGift");

const envelope = document.getElementById("envelope");

const typingText = document.getElementById("typingText");

const playMusicBtn = document.getElementById("playMusic");
const birthdaySong = document.getElementById("birthdaySong");

const surpriseBtn = document.getElementById("surpriseBtn");

const messageCard = document.getElementById("messageCard");

const carouselImage = document.getElementById("carouselImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");



// ==========================================
// DETECTAR MOVIL
// ==========================================

const esMovil =
/Android|iPhone|iPad|iPod/i.test(
navigator.userAgent
);

function vibrar(ms = 80){

    if(navigator.vibrate){

        navigator.vibrate(ms);
    }

}
// ==========================================
// ABRIR REGALO
// ==========================================

openGift.addEventListener("click", () => {

    vibrar(120);

    confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: 0.6 }
    });

    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";
        mainContent.style.display = "block";

        iniciarMaquinaEscribir();

    }, 1000);

});

// ==========================================
// MAQUINA DE ESCRIBIR
// ==========================================

const texto =
"🎂 Feliz Cumpleaños ✨";

let index = 0;

function iniciarMaquinaEscribir() {

    typingText.innerHTML = "";

    escribir();
}

function escribir() {

    if(index < texto.length){

        typingText.innerHTML += texto.charAt(index);

        index++;

        setTimeout(escribir, 80);
    }
}



// ==========================================
// CARTA
// ==========================================

envelope.addEventListener("click", () => {

    vibrar();

    envelope.classList.toggle("open");

});

envelope.addEventListener("touchstart", () => {

    envelope.style.transform = "scale(0.97)";

});

envelope.addEventListener("touchend", () => {

    envelope.style.transform = "scale(1)";

});
// ==========================================
// CARRUSEL
// ==========================================

const images = [

    "friends.jpg",
    "back.jpg",
    "xd.png",
    "bunny.avif"

];

let currentImage = 0;

function mostrarImagen() {

    carouselImage.src =
        images[currentImage];

}

nextBtn.addEventListener("click", () => {

    currentImage++;

    if(currentImage >= images.length){

        currentImage = 0;

    }

    mostrarImagen();

});

prevBtn.addEventListener("click", () => {

    currentImage--;

    if(currentImage < 0){

        currentImage =
            images.length - 1;

    }

    mostrarImagen();

});

// Mostrar primera imagen al cargar

mostrarImagen();

// ==========================================
// SWIPE MOVIL
// ==========================================

let startX = 0;

carouselImage.addEventListener(
    "touchstart",
    e => {

        startX =
            e.touches[0].clientX;
    }
);

carouselImage.addEventListener(
    "touchend",
    e => {

        let endX =
            e.changedTouches[0].clientX;

        if(startX - endX > 50){

            nextBtn.click();
        }

        if(endX - startX > 50){

            prevBtn.click();
        }

    }
);

// ==========================================
// MUSICA
// ==========================================
let reproduciendo = false;
playMusicBtn.addEventListener("click", () => {

    vibrar();

    if(!reproduciendo){

        birthdaySong.play();

        playMusicBtn.innerHTML =
        "⏸ Pausar música";

        reproduciendo = true;

    }else{

        birthdaySong.pause();

        playMusicBtn.innerHTML =
        "▶ Reproducir música";

        reproduciendo = false;
    }

});

// ==========================================
// FUEGOS ARTIFICIALES
// ==========================================



// ==========================================
// CORAZONES CURSOR
// ==========================================

function crearCorazon(x, y){

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "✨";

    heart.style.left = x + "px";
    heart.style.top = y + "px";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 2000);

}

let ultimoCorazon = 0;

// PC

document.addEventListener(
    "mousemove",
    e => {

        if(Math.random() > 0.8){

            crearCorazon(
                e.clientX,
                e.clientY
            );

        }

    }
);

// MOVIL

document.addEventListener(
    "touchmove",
    e => {

        const ahora = Date.now();

        if(ahora - ultimoCorazon > 80){

            crearCorazon(
                e.touches[0].clientX,
                e.touches[0].clientY
            );

            ultimoCorazon = ahora;

        }

    }
);

// ==========================================
// EFECTO 3D TARJETA
// ==========================================

messageCard.addEventListener(
    "mousemove",
    e => {

        const rect =
            messageCard.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateY =
            (x - centerX) / 25;

        const rotateX =
            -(y - centerY) / 25;

        messageCard.style.transform =

        `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)
        `;
    }
);

messageCard.addEventListener(
    "mouseleave",
    () => {

        messageCard.style.transform =

        `
        rotateX(0deg)
        rotateY(0deg)
        scale(1)
        `;
    }
);

// ==========================================
// EFECTO 3D MOVIL
// ==========================================

messageCard.addEventListener(
    "touchmove",
    (e) => {

        const touch = e.touches[0];

        const rect =
            messageCard.getBoundingClientRect();

        const x =
            touch.clientX - rect.left;

        const y =
            touch.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateY =
            (x - centerX) / 20;

        const rotateX =
            -(y - centerY) / 20;

        messageCard.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.03)
        `;
    }
);

messageCard.addEventListener(
    "touchend",
    () => {

        messageCard.style.transform = `
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
        `;
    }
);


// ==========================================
// ESTRELLAS
// ==========================================

function crearEstrella(){

    const star =
        document.createElement("div");

    star.classList.add("star");

    star.innerHTML = "✨";

    star.style.left =
        Math.random() * window.innerWidth + "px";

    star.style.top =
        Math.random() * window.innerHeight + "px";

    star.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    document.body.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 4000);

}

if(esMovil){

    setInterval(crearEstrella, 700);

}else{

    setInterval(crearEstrella, 300);

}

// ==========================================
// LLUVIA DE CORAZONES INICIAL
// ==========================================

function lluviaInicial(){

    for(let i = 0; i < 50; i++){

        setTimeout(() => {

            crearCorazon(

                Math.random() * window.innerWidth,

                Math.random() * window.innerHeight

            );

        }, i * 100);

    }

}

setTimeout(lluviaInicial, 2500);

// ==========================================
// MENSAJE FINAL AUTOMATICO
// ==========================================

surpriseBtn.addEventListener("click", () => {

    vibrar(150);

    for(let i = 0; i < 5; i++){

        setTimeout(() => {

            confetti({

                particleCount: 200,
                spread: 180,

                origin: {

                    x: Math.random(),
                    y: Math.random()

                }

            });

        }, i * 400);

    }

});