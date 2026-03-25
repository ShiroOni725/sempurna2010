const questBox = document.getElementById('quest-box');
const barFill = document.getElementById('bar-fill');
const missionCount = document.getElementById('mission-count');
const progressPercent = document.getElementById('progress-percent');
const music = document.getElementById('bg-music');
const sideNav = document.querySelector('.side-nav');

let currentLv = 1;
let heartsCaught = 0;

// ===== FLOATING HEARTS BACKGROUND =====
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;
    const hearts = ['💗', '💕', '💖', '🩷', '♥', '💘'];
    for (let i = 0; i < 12; i++) {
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

// ===== MOBILE NAV =====
const mobileToggle = document.getElementById('mobile-nav-toggle');
if (mobileToggle && sideNav) {
    mobileToggle.addEventListener('click', function() {
        sideNav.classList.toggle('mobile-open');
        mobileToggle.classList.toggle('active');
    });
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 &&
            sideNav.classList.contains('mobile-open') &&
            !sideNav.contains(e.target) &&
            !mobileToggle.contains(e.target)) {
            sideNav.classList.remove('mobile-open');
            mobileToggle.classList.remove('active');
        }
    });
}

// ===== NAV =====
function showSideNav() {
    if (!sideNav) return;
    sideNav.style.display = 'block';
    requestAnimationFrame(() => {
        sideNav.style.opacity = '1';
        sideNav.style.transform = 'translateX(0)';
    });
}

function hideSideNav() {
    if (!sideNav) return;
    sideNav.style.opacity = '0';
    sideNav.style.transform = 'translateX(-20px)';
    setTimeout(() => sideNav.style.display = 'none', 300);
}

function setActiveNav() {
    const links = document.querySelectorAll('.side-nav a');
    const path = window.location.pathname.split('/').pop();
    links.forEach(link => {
        const href = link.getAttribute('href').split('/').pop();
        if (href === path || (href === 'quest.html' && path === 'quest.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function initLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('isVerified');
            hideSideNav();
            window.location.href = 'index.html';
        });
    }
}

function requireVerification() {
    if (sessionStorage.getItem('isVerified') !== 'true') {
        hideSideNav();
        questBox.innerHTML = `
            <h2>Access Denied</h2>
            <p>Please go back to the main page and verify first before continuing.</p>
            <button class="btn-choice" onclick="window.location.href='index.html'">Back to Verification</button>
        `;
        return false;
    }
    showSideNav();
    setActiveNav();
    initLogout();
    return true;
}

if (requireVerification()) {
    loadMission(1);
}

function loadMission(lv) {
    currentLv = lv;
    const pct = Math.round(lv * 100 / 9);
    missionCount.innerText = `Mission: ${lv} of 9`;
    barFill.style.width = pct + "%";
    if (progressPercent) progressPercent.textContent = pct + "%";
    questBox.innerHTML = "";
    questBox.style.animation = 'none';
    requestAnimationFrame(() => {
        questBox.style.animation = 'cardAppear 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    switch(lv) {
        case 1: mission1(); break;
        case 2: mission2(); break;
        case 3: mission3(); break;
        case 4: mission5(); break;
        case 5: mission6(); break;
        case 6: mission7(); break;
        case 7: mission8(); break;
        case 8: mission9(); break;
        case 9: mission10(); break;
        default: finishQuest();
    }
}

// --- MISSION 1: IDENTITY CHECK ---
function mission1() {
    questBox.innerHTML = `
        <h2>Mission 1: Identity Check</h2>
        <p>Masukin nama panggilan kesayangan kita...</p>
        <input type="text" id="ans1" class="input-field" placeholder="Type here...">
        <button class="btn-choice" onclick="check1()">Verify</button>
    `;
}
function check1() {
    if(document.getElementById('ans1').value.toLowerCase().includes('bebe')) loadMission(2);
    else showToast("Salah! Kamu siapa?! 🧐");
}

// --- MISSION 2: MEMORY RECALL ---
function mission2() {
    questBox.innerHTML = `
        <h2>Mission 2: Memory Recall</h2>
        <p>Di mana tempat pertama kali kita makan bareng?</p>
        <input type="text" id="ans2" class="input-field" placeholder="Type here...">
        <button class="btn-choice" onclick="check2()">Kirim</button>
    `;
}
function check2() {
    if(document.getElementById('ans2').value.toLowerCase().includes('artos')) loadMission(3);
    else showToast("Waduh, masa lupa? Pantesan ngambek! 😜");
}

// --- MISSION 3: LOVE DECODER ---
function mission3() {
    questBox.innerHTML = `
        <img src="https://media.tenor.com/2m_N6_U6J70AAAAi/mocha-bear.gif" class="mission-gif">
        <h2>Mission 3: Love Decoder</h2>
        <p>Aku punya pesan rahasia buat kamu: <br>
        <strong style="color: var(--pink-600); letter-spacing: 2px; font-size: 16px;">"9-12-15-22-5-25-15-21"</strong></p>
        <p style="font-size: 12px; color: var(--text-muted);">Hint: Urutan abjad (1=A, 2=B...)</p>
        <input type="text" id="ans4" class="input-field" placeholder="Apa kata rahasianya?">
        <button class="btn-choice" onclick="check3()">Decode!</button>
    `;
}

function check3() {
    const val = document.getElementById('ans4').value.toLowerCase().trim();
    if(val === "i love you") {
        showToast("Pintar banget siii! Lanjut yaa ❤️", "success");
        setTimeout(() => loadMission(5), 1000);
    } else {
        showToast("Ayo hitung lagi abjadnya sayang... 🧐");
    }
}

// --- MISSION 4: PINKY PROMISE (RUNAWAY BUTTON) ---
function mission5() {
    questBox.innerHTML = `
        <h2>Mission 4: Pinky Promise</h2>
        <p>Janji gak bakal marah lagi ya sayang?</p>
        <button id="run-btn" class="btn-choice runaway-btn" onmouseover="runAway()">JANJI ❤️</button>
    `;
}
function runAway() {
    const btn = document.getElementById('run-btn');
    btn.style.top = Math.random() * 100 + "px";
    btn.style.left = Math.random() * 100 + "px";
    btn.onclick = () => loadMission(6);
}

// --- MISSION 5: HEART COLLECTOR ---
function mission6() {
    questBox.innerHTML = `
        <h2>Mission 5: Collector of Love</h2>
        <p>Tangkap 10 hati yang jatuh untuk membuktikan kesabaranmu, Tuan Putri... ❤️</p>
        <div id="game-canvas">
            <div id="basket">🧺</div>
            <div id="score-board">Hearts: <span id="score">0</span>/10</div>
        </div>
        <p style="font-size: 11px; margin-top: 8px; color: var(--text-muted);">(Geser mouse/jarimu di dalam kotak untuk gerakin keranjang)</p>
    `;

    const canvas = document.getElementById('game-canvas');
    const basket = document.getElementById('basket');
    const scoreText = document.getElementById('score');
    let score = 0;
    let gameActive = true;

    function moveBasket(x) {
        if (!gameActive) return;
        const rect = canvas.getBoundingClientRect();
        if (x < 25) x = 25;
        if (x > rect.width - 25) x = rect.width - 25;
        basket.style.left = x + 'px';
    }

    canvas.onmousemove = (e) => {
        const rect = canvas.getBoundingClientRect();
        moveBasket(e.clientX - rect.left);
    };

    canvas.ontouchmove = (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        moveBasket(touch.clientX - rect.left);
    };

    function spawnHeart() {
        if (!gameActive) return;
        const heart = document.createElement('div');
        heart.innerHTML = "❤️";
        heart.className = "falling-heart";
        heart.style.left = Math.random() * (canvas.offsetWidth - 30) + "px";
        canvas.appendChild(heart);

        let top = 0;
        const fallInterval = setInterval(() => {
            top += 3;
            heart.style.top = top + "px";

            const bRect = basket.getBoundingClientRect();
            const hRect = heart.getBoundingClientRect();

            if (hRect.bottom >= bRect.top && hRect.left < bRect.right && hRect.right > bRect.left) {
                score++;
                scoreText.innerText = score;
                heart.remove();
                clearInterval(fallInterval);
                if (score >= 10) {
                    gameActive = false;
                    setTimeout(() => {
                        showToast("Hati terkumpul! Altair sayang banget sama kamu... ❤️", "success");
                        setTimeout(() => loadMission(7), 1200);
                    }, 500);
                }
            }

            if (top > canvas.offsetHeight) {
                heart.remove();
                clearInterval(fallInterval);
            }
        }, 20);

        if (gameActive) setTimeout(spawnHeart, 1000);
    }

    spawnHeart();
}

function check6() {
    if(document.getElementById('ans6').value.toLowerCase().includes('sekolah')) loadMission(7);
    else showToast("Salah fokus nih! Liat fotonya bener-bener!");
}

// --- MISSION 6: MOOD BOOSTER ---
function mission7() {
    questBox.innerHTML = `
        <h2>Mission 6: Mood Booster</h2>
        <p>Sebutin 3 hal yang kamu suka dari Altair!</p>
        <input type="text" id="m7-1" class="input-field" placeholder="1.">
        <input type="text" id="m7-2" class="input-field" placeholder="2.">
        <input type="text" id="m7-3" class="input-field" placeholder="3.">
        <button class="btn-choice" onclick="loadMission(8)">Kirim Sayang</button>
    `;
}

// --- MISSION 7: VIRTUAL HUG ---
function mission8() {
    questBox.innerHTML = `
        <img src="https://media.tenor.com/S8pE7H93t74AAAAi/milk-and-mocha-bear.gif" class="mission-gif">
        <h2>Mission 7: Virtual Hug</h2>
        <p>Tekan dan Tahan tombol peluk selama 10 detik tanpa dilepas ya sayang... 🤗</p>

        <div class="hug-container">
            <div id="hug-progress-circle"></div>
            <button id="hug-btn" class="hug-btn" onmousedown="startHug()" onmouseup="stopHug()" onmouseleave="stopHug()" ontouchstart="startHug()" ontouchend="stopHug()">HUG</button>
        </div>

        <p id="hug-timer-text" class="hug-timer-text">Hold it! ❤️</p>
    `;
}

let hugTimer;
let holdTime = 0;
let hugInterval;

function startHug() {
    const btn = document.getElementById('hug-btn');
    const timerText = document.getElementById('hug-timer-text');
    const progressCircle = document.getElementById('hug-progress-circle');

    btn.style.transform = "scale(0.92)";
    holdTime = 0;

    hugInterval = setInterval(() => {
        holdTime += 1;
        timerText.innerText = `Memeluk... ${holdTime}s`;

        progressCircle.style.transform = `scale(${1 + (holdTime / 12)})`;
        progressCircle.style.opacity = holdTime / 10;
        progressCircle.style.borderColor = `rgba(255, 61, 127, ${0.2 + holdTime * 0.08})`;

        if (holdTime >= 10) {
            clearInterval(hugInterval);
            showToast("Makasih pelukannya sayang! Altair ngerasa jauh lebih baik sekarang... ❤️", "success");
            setTimeout(() => loadMission(9), 1200);
        }
    }, 1000);
}

function stopHug() {
    const btn = document.getElementById('hug-btn');
    const timerText = document.getElementById('hug-timer-text');
    const progressCircle = document.getElementById('hug-progress-circle');

    clearInterval(hugInterval);

    if (holdTime < 10) {
        btn.style.transform = "scale(1)";
        timerText.innerText = "Yah dilepas... Ulangi lagi dari awal ya! 🥺";
        progressCircle.style.transform = "scale(1)";
        progressCircle.style.opacity = "0";
        holdTime = 0;
    }
}

// --- MISSION 8: THE FINAL CODE ---
function mission9() {
    questBox.innerHTML = `
        <h2>Mission 8: The Final Code</h2>
        <p>Silahkan tanya Radhika buat kodenya, dan masukkan disini!</p>
        <input type="text" id="ans9" class="input-field" placeholder="Enter the code...">
        <button class="btn-choice" onclick="check9()">Unlock</button>
    `;
}
function check9() {
    if(document.getElementById('ans9').value === "28112025") loadMission(10);
    else showToast("Cek WA kamu bener-bener!");
}

// --- MISSION 9: THE LAST STEP ---
function mission10() {
    questBox.innerHTML = `
        <h2>Mission 9: The Last Step</h2>
        <p>Klik segel terakhir ini untuk membuka semuanya...</p>
        <button class="btn-choice" onclick="finishQuest()">BUKA SEGEL ❤️</button>
    `;
}

function finishQuest() {
    window.location.href = "letter.html";
}

// ===== TOAST NOTIFICATION =====
function showToast(msg, type) {
    // Remove existing toast
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = msg;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        padding: 14px 28px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #25D366, #128C7E)' : 'linear-gradient(135deg, var(--pink-400), var(--pink-600))'};
        color: white;
        border-radius: 50px;
        font-family: 'Poppins', sans-serif;
        font-size: 13px;
        font-weight: 500;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        z-index: 10000;
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 90%;
        text-align: center;
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
