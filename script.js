// ===========================
// PUERTAS
// ===========================

const music = document.getElementById("music");

function openInvitation() {

    document.querySelector(".left").classList.add("openLeft");
    document.querySelector(".right").classList.add("openRight");

    setTimeout(() => {
        document.getElementById("doors").style.display = "none";
    }, 2000);

    music.play();

}

// ===========================
// BOTÓN MÚSICA
// ===========================

let playing = true;

function toggleMusic(){

    if(playing){

        music.pause();
        playing = false;

    }else{

        music.play();
        playing = true;

    }

}

// ===========================
// CUENTA REGRESIVA
// ===========================

const eventDate = new Date("December 30, 2026 19:00:00").getTime();

const interval = setInterval(function(){

    const now = new Date().getTime();

    const distance = eventDate - now;

    const days = Math.floor(distance / (1000*60*60*24));

    const hours = Math.floor(
        (distance % (1000*60*60*24))
        /(1000*60*60)
    );

    const minutes = Math.floor(
        (distance % (1000*60*60))
        /(1000*60)
    );

    const seconds = Math.floor(
        (distance % (1000*60))
        /1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    if(distance < 0){

        clearInterval(interval);

        document.getElementById("timer").innerHTML =
        "<h2>¡Hoy es el gran día! 🎉</h2>";

    }

},1000);

// ===========================
// ANIMACIÓN AL HACER SCROLL
// ===========================

const cards = document.querySelectorAll(".card, .dress, .countdown, .hero");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

});

cards.forEach(card=>{

    card.style.opacity = "0";
    card.style.transform = "translateY(80px)";
    card.style.transition = "1s";

    observer.observe(card);

});