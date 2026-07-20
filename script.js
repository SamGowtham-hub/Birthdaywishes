const loadingScreen = document.getElementById("loadingScreen");
const startBtn = document.getElementById("startBtn");
const mainWrapper = document.getElementById("mainWrapper");

const blowButton = document.getElementById("blowCandle");
const flame = document.querySelector(".flame");
const wishMessage = document.getElementById("wishMessage");

const birthdayMusic = document.getElementById("birthdayMusic");

const typingText = document.getElementById("typingText");

const surpriseBtn = document.getElementById("surpriseBtn");
const finalSurprise = document.getElementById("finalSurprise");

const openGift = document.getElementById("openGift");
const giftReveal = document.getElementById("giftReveal");

const confettiCanvas = document.getElementById("confettiCanvas");

const ctx = confettiCanvas.getContext("2d");

let typingIndex = 0;

let candleBlown = false;

let particles = [];

const birthdayLetter = `Happy Birthday!

Today is not just another day.

It is a reminder that the world became a better place the moment you arrived.

May your smile never fade.

May every dream you've been waiting for slowly become your reality.

May happiness find you wherever life takes you.

Thank you for being such a wonderful person.

Keep shining.

Keep smiling.

And never stop believing in yourself.

Happy Birthday once again! ❤️`;

startBtn.addEventListener("click", () => {

    loadingScreen.style.opacity = "0";

    setTimeout(() => {

        loadingScreen.style.display = "none";

        mainWrapper.classList.remove("hidden");

        startTyping();

        playMusic();

    }, 800);

});

function playMusic(){

    if(!birthdayMusic) return;

    birthdayMusic.volume = 0.35;

    birthdayMusic.play().catch(() => {

        console.log("Autoplay prevented by browser.");

    });

}

function startTyping(){

    if(!typingText) return;

    if(typingIndex < birthdayLetter.length){

        typingText.textContent += birthdayLetter.charAt(typingIndex);

        typingIndex++;

        setTimeout(startTyping,40);

    }

}

function resizeCanvas(){

    confettiCanvas.width = window.innerWidth;

    confettiCanvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);
const confettiColors = [

    "#ff4f88",
    "#ffd54f",
    "#81c784",
    "#4fc3f7",
    "#ba68c8",
    "#ffffff"

];

function random(min,max){

    return Math.random() * (max - min) + min;

}

class ConfettiParticle{

    constructor(){

        this.x = random(0,confettiCanvas.width);

        this.y = random(-200,-20);

        this.size = random(5,10);

        this.speed = random(2,6);

        this.angle = random(0,360);

        this.rotation = random(-0.2,0.2);

        this.color = confettiColors[
            Math.floor(
                Math.random() * confettiColors.length
            )
        ];

    }

    update(){

        this.y += this.speed;

        this.x += Math.sin(this.angle) * 2;

        this.angle += this.rotation;

    }

    draw(){

        ctx.save();

        ctx.translate(this.x,this.y);

        ctx.rotate(this.angle);

        ctx.fillStyle = this.color;

        ctx.fillRect(

            -this.size / 2,

            -this.size / 2,

            this.size,

            this.size

        );

        ctx.restore();

    }

}

function launchConfetti(amount = 150){

    particles = [];

    for(let i = 0; i < amount; i++){

        particles.push(

            new ConfettiParticle()

        );

    }

    animateConfetti();

}

function animateConfetti(){

    ctx.clearRect(

        0,

        0,

        confettiCanvas.width,

        confettiCanvas.height

    );

    particles.forEach((particle)=>{

        particle.update();

        particle.draw();

    });

    particles = particles.filter((particle)=>{

        return particle.y < confettiCanvas.height + 30;

    });

    if(particles.length > 0){

        requestAnimationFrame(

            animateConfetti

        );

    }

}

blowButton.addEventListener("click",()=>{

    if(candleBlown) return;

    candleBlown = true;

    if(flame){

        flame.style.transition = ".6s";

        flame.style.opacity = "0";

        flame.style.transform =

        "translateX(-50%) scale(0) rotate(-45deg)";

    }

    setTimeout(()=>{

        wishMessage.classList.remove("hidden");

        wishMessage.scrollIntoView({

            behavior:"smooth",

            block:"center"

        });

        launchConfetti();

    },700);

});

surpriseBtn.addEventListener("click",()=>{

    finalSurprise.classList.remove("hidden");

    finalSurprise.scrollIntoView({

        behavior:"smooth"

    });

});

openGift.addEventListener("click",()=>{

    finalSurprise.classList.add("hidden");

    giftReveal.classList.remove("hidden");

    giftReveal.scrollIntoView({

        behavior:"smooth"

    });

    launchConfetti(250);

});
document.addEventListener("keydown",(event)=>{

    switch(event.key){

        case "Enter":

            if(

                !mainWrapper.classList.contains("hidden")

                &&

                !candleBlown

            ){

                blowButton.click();

            }

        break;

        case "Escape":

            if(

                !finalSurprise.classList.contains("hidden")

            ){

                finalSurprise.classList.add("hidden");

            }

        break;

    }

});

document.addEventListener("click",(event)=>{

    const heart = document.createElement("span");

    heart.textContent = "❤️";

    heart.style.position = "fixed";

    heart.style.left = event.clientX + "px";

    heart.style.top = event.clientY + "px";

    heart.style.fontSize = "22px";

    heart.style.pointerEvents = "none";

    heart.style.transition = "all 1s ease";

    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    requestAnimationFrame(()=>{

        heart.style.transform =

        "translateY(-80px) scale(2)";

        heart.style.opacity = "0";

    });

    setTimeout(()=>{

        heart.remove();

    },1000);

});

document.addEventListener("visibilitychange",()=>{

    if(!birthdayMusic) return;

    if(document.hidden){

        birthdayMusic.pause();

    }

    else{

        birthdayMusic.play().catch(()=>{});

    }

});

const imageSources = [

    "assets/images/photo1.jpg",

    "assets/images/photo2.jpg",

    "assets/images/photo3.jpg",

    "assets/images/photo4.jpg",

    "assets/images/photo5.jpg",

    "assets/images/photo6.jpg"

];

imageSources.forEach((src)=>{

    const img = new Image();

    img.src = src;

});

document.querySelectorAll("button").forEach((button)=>{

    if(

        !button.hasAttribute("aria-label")

    ){

        button.setAttribute(

            "aria-label",

            button.textContent.trim()

        );

    }

});
window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    document.body.style.transition="opacity .8s ease";

    requestAnimationFrame(()=>{

        document.body.style.opacity="1";

    });

});

["blowCandle","surpriseBtn","openGift"].forEach((id)=>{

    const button = document.getElementById(id);

    if(!button) return;

    button.addEventListener("click",()=>{

        button.disabled = true;

        setTimeout(()=>{

            button.disabled = false;

        },400);

    });

});

if(confettiCanvas){

    resizeCanvas();

}

console.log(

    "🎉 Just Open & See ❤️ Loaded Successfully!"

);
const galleryImages = document.querySelectorAll(".gallery-image");

let currentImage = 0;

function changeMemoryImage() {

    if (galleryImages.length <= 1) return;

    galleryImages[currentImage].classList.remove("active");

    currentImage++;

    if (currentImage >= galleryImages.length) {
        currentImage = 0;
    }

    galleryImages[currentImage].classList.add("active");
}

/* Change image every 4 seconds */
setInterval(changeMemoryImage, 4000);