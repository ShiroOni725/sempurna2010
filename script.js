document.addEventListener("DOMContentLoaded", function() {
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    const progressText = document.querySelector('.progress-text');
    const progressFill = document.querySelector('.progress-fill');
    const authBtn = document.getElementById('auth-btn');
    const authInput = document.getElementById('auth-input');
    const authContainer = document.getElementById('auth-container');
    const homePage = document.getElementById('home-page');
    const errorMsg = document.getElementById('error-msg');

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
    const sideNav = document.getElementById('side-nav');

    if (mobileToggle && sideNav) {
        mobileToggle.addEventListener('click', function() {
            sideNav.classList.toggle('mobile-open');
            mobileToggle.classList.toggle('active');
        });

        // Close on outside click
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

    // ===== LOADING =====
    function finishLoading() {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            mainContent.style.display = 'flex';
            document.body.style.overflow = 'auto';
            sessionStorage.setItem('hasLoaded', 'true');
        }, 800);
    }

    function setProgress(pct) {
        progressFill.style.width = pct + '%';
        progressText.textContent = `Loading Love... ${Math.round(pct)}%`;
    }

    if (sessionStorage.getItem('hasLoaded')) {
        loadingScreen.style.display = 'none';
        mainContent.style.display = 'flex';
        document.body.style.overflow = 'auto';
    } else {
        let percent = 0;
        setProgress(percent);

        const interval = setInterval(() => {
            percent += 2.5;
            if (percent > 100) percent = 100;
            setProgress(percent);

            if (percent >= 100) {
                clearInterval(interval);
            }
        }, 100);

        setTimeout(finishLoading, 4500);
    }

    // ===== AUTH =====
    const KODE_RAHASIA = "nafeeza";
    const continueBtn = document.getElementById('continue-btn');
    const logoutBtn = document.getElementById('logout-btn');

    function showSideNav() {
        if (sideNav) {
            sideNav.style.display = 'block';
            requestAnimationFrame(() => {
                sideNav.style.opacity = '1';
                sideNav.style.transform = 'translateX(0)';
            });
            setActiveNav();
        }
    }

    function hideSideNav() {
        if (sideNav) {
            sideNav.style.opacity = '0';
            sideNav.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                sideNav.style.display = 'none';
            }, 300);
        }
    }

    function setActiveNav() {
        const links = document.querySelectorAll('.side-nav a');
        const path = window.location.pathname.split('/').pop();
        links.forEach(link => {
            const href = link.getAttribute('href').split('/').pop();
            if (href === path || (href === 'index.html' && (path === '' || path === 'index.html'))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    hideSideNav();

    if (sessionStorage.getItem('isVerified') === 'true') {
        showSideNav();
    }

    authBtn.addEventListener('click', function() {
        const value = authInput.value.toLowerCase().trim();

        if (value === KODE_RAHASIA) {
            sessionStorage.setItem('isVerified', 'true');
            authContainer.style.opacity = '0';
            authContainer.style.transform = 'translateY(-20px) scale(0.95)';
            authContainer.style.transition = 'all 0.6s ease';
            setTimeout(() => {
                authContainer.style.display = 'none';
                homePage.classList.remove('hidden');
                homePage.classList.add('fade-in');
                showSideNav();
                document.body.style.overflow = 'auto';
            }, 600);
        } else {
            errorMsg.classList.remove('hidden');
            authInput.style.borderColor = "var(--pink-500)";
            authInput.style.boxShadow = "0 0 0 4px rgba(255, 61, 127, 0.15)";

            setTimeout(() => {
                errorMsg.classList.add('hidden');
                authInput.style.borderColor = "";
                authInput.style.boxShadow = "";
            }, 3000);
        }
    });

    authInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            authBtn.click();
        }
    });

    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            window.location.href = 'quest.html';
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            sessionStorage.removeItem('isVerified');
            hideSideNav();
            window.location.href = 'index.html';
        });
    }

    if (sessionStorage.getItem('isVerified') === 'true') {
        showSideNav();
        authContainer.style.display = 'none';
        homePage.classList.remove('hidden');
        mainContent.style.display = 'flex';
    }
});
