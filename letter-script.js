const music = document.getElementById('bg-music');

// ===== FLOATING HEARTS BACKGROUND =====
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;
    const hearts = ['💗', '💕', '💖', '🩷', '♥', '💘'];
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('span');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.cssText = `
            position: absolute;
            font-size: ${12 + Math.random() * 18}px;
            left: ${Math.random() * 100}%;
            animation: floatHeart ${8 + Math.random() * 12}s linear infinite;
            animation-delay: ${Math.random() * 10}s;
            opacity: 0;
        `;
        container.appendChild(heart);
    }
}
createFloatingHearts();

const letterContent = `Halooo SaYanGgGg!! how es yur dey tudey?? ay hope its gud..!!

em veri sori for wat ay did yesterday, hmmmm. I just want to say thank you for what yu did 2 deys ego, i actually want to make this yesterday, but i cant since i forgot a bit of the code.. so i studied a little yesterday and today..

i am really glad i have a girlfriend like you! such a peak girlfriend aint you? i wish you and i can be together even if i gotta wait 10 years 15 years, that means nothing if i can live with you forever..

i do really really love you lell.. yes i guess i am indeed an unwanted child?? lelelleelell but its okay, i am not sad enimor because i have YOU!! A really sweet girlfriend!!!!

i am sorry if this thing looks like an absolute garbage, trash ui, and some shit like that.. its just that if i want to make a beautiful UI like the other web ive made, it would take a longer time maybe usually 2 days or 1 day, while i made this between 10 hours hehehe,

at last ill say thank you for being my really really sweet girlfriend!1!!11!1!`;

const words = letterContent.split(' ');
let wordIndex = 0;
const container = document.getElementById('typewriter-text');

function openLetter() {
    document.getElementById('envelope').style.opacity = '0';
    document.getElementById('envelope').style.transform = 'scale(0.8) translateY(-20px)';
    document.getElementById('envelope').style.transition = 'all 0.6s ease';

    setTimeout(() => {
        document.getElementById('envelope').classList.add('hidden');
        document.getElementById('letter-card').classList.remove('hidden');
    }, 600);

    music.volume = 0.5;
    music.play().catch(e => console.log("Music blocked, user needs to interact"));

    setTimeout(typeWords, 800);
}

function typeWords() {
    if (wordIndex < words.length) {
        const span = document.createElement('span');
        span.className = 'word';
        span.style.animationDelay = '0s';

        let currentWord = words[wordIndex];
        span.innerText = currentWord + ' ';

        container.appendChild(span);
        wordIndex++;

        const card = document.getElementById('letter-card');
        card.scrollTop = card.scrollHeight;

        setTimeout(typeWords, 350);
    } else {
        setTimeout(() => {
            const finalAction = document.getElementById('final-action');
            finalAction.classList.remove('hidden');
            finalAction.style.animation = 'fadeInUp 0.8s ease-out';
        }, 1200);
    }
}

function sendWa() {
    const noWa = "628XXXXXXXXXX";
    const text = encodeURIComponent("I forgive you, Altair! ❤️ Mahakarya lo peak parah jirlah! Visualnya konsisten & meletuk-letuk di hati! ✨");
    window.location.href = `https://wa.me/${noWa}?text=${text}`;
}
