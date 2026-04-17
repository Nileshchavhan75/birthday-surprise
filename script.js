// Screen elements
const typingScreen = document.getElementById('typingScreen');
const galleryScreen = document.getElementById('galleryScreen');
const wishScreen = document.getElementById('wishScreen');
const nextToPhotos = document.getElementById('nextToPhotos');
const nextToWish = document.getElementById('nextToWish');
const backToStart = document.getElementById('backToStart');

// Typing animation
const typingText = document.getElementById('typingText');
const fullText = "Happy Birthday Sakshi! 🎂";
let charIndex = 0;

function typeWriter() {
    if (charIndex < fullText.length) {
        typingText.innerHTML += fullText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 120);
    }
}

// Generate 15 photos dynamically
function generatePhotoGrid() {
    const photoGrid = document.getElementById('photoGrid');
    const captions = [
        "That beautiful smile 😊",
        "Such a lovely vibe ✨",
        "You're amazing 💫",
        "Pure joy captured 🎈",
        "So much fun together 🎉",
        "What a gorgeous soul 💖",
        "Making memories 🌸",
        "You shine so bright ⭐",
        "Absolutely adorable 🥰",
        "One of my favorites 🎀",
        "Simply the best 🌈",
        "Cherished moments 💎",
        "Heartwarming smile 💝",
        "Beautiful inside out 🌺",
        "Truly special 🌟"
    ];
    
    for (let i = 1; i <= 15; i++) {
        const delay = (i - 1) % 4;
        const card = document.createElement('div');
        card.className = `photo-card floating delay-${delay}`;
        card.innerHTML = `
            <div class="photo-frame">
                <img src="photos/photo${i}.jpeg" alt="Memory ${i}" onerror="this.src='https://via.placeholder.com/300x250?text=Add+Photo+${i}'">
                <div class="photo-overlay">
                    <span><i class="fas fa-search-plus"></i> Click me</span>
                </div>
            </div>
            <p class="photo-caption">${captions[i-1]}</p>
        `;
        
        // Add click event for modal
        const frame = card.querySelector('.photo-frame');
        frame.addEventListener('click', () => {
            const imgSrc = frame.querySelector('img').src;
            const caption = card.querySelector('.photo-caption').textContent;
            openModal(imgSrc, caption);
        });
        
        photoGrid.appendChild(card);
    }
}

// Modal functions
const photoModal = document.getElementById('photoModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.querySelector('.close-modal');

function openModal(imgSrc, caption) {
    modalImg.src = imgSrc;
    modalCaption.textContent = caption;
    photoModal.style.display = 'flex';
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        photoModal.style.display = 'none';
    });
}

if (photoModal) {
    photoModal.addEventListener('click', (e) => {
        if (e.target === photoModal) {
            photoModal.style.display = 'none';
        }
    });
}

// Create floating hearts
function createHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    if (!heartsContainer) return;
    const hearts = ['❤️', '💖', '💕', '💗', '💓', '💞', '🎂', '🎈', '🎉', '✨', '⭐', '🌸'];
    
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 25 + 15 + 'px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.opacity = Math.random() * 0.6 + 0.3;
        heart.style.animation = `floatHeart ${Math.random() * 6 + 4}s linear infinite`;
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.pointerEvents = 'none';
        heartsContainer.appendChild(heart);
    }
}

// Create confetti
function createConfetti() {
    const confettiContainer = document.getElementById('confetti-container');
    if (!confettiContainer) return;
    const colors = ['#ff4081', '#f50057', '#00bcd4', '#4caf50', '#ff9800', '#ffeb3b', '#e91e63', '#9c27b0'];
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 12 + 6 + 'px';
        confetti.style.height = Math.random() * 12 + 6 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.opacity = Math.random() * 0.8 + 0.2;
        confetti.style.zIndex = '999';
        confetti.style.pointerEvents = 'none';
        
        confettiContainer.appendChild(confetti);
        animateConfetti(confetti);
    }
}

function animateConfetti(confetti) {
    const animation = confetti.animate([
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 4000 + 2000,
        easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
    });
    
    animation.onfinish = () => confetti.remove();
}

// Screen navigation
if (nextToPhotos) {
    nextToPhotos.addEventListener('click', () => {
        typingScreen.classList.remove('active');
        galleryScreen.classList.add('active');
        createConfetti();
    });
}

if (nextToWish) {
    nextToWish.addEventListener('click', () => {
        galleryScreen.classList.remove('active');
        wishScreen.classList.add('active');
        createConfetti();
    });
}

if (backToStart) {
    backToStart.addEventListener('click', () => {
        wishScreen.classList.remove('active');
        typingScreen.classList.add('active');
        typingText.innerHTML = '';
        charIndex = 0;
        setTimeout(typeWriter, 500);
        createConfetti();
    });
}

// ========== FRONT PAGE CANDLE BLOWING ==========
const frontFlame = document.getElementById('frontFlame');
const frontCandle = document.getElementById('frontCandle');
const resetFrontCandle = document.getElementById('resetFrontCandle');

let frontCandleLit = true;

function blowFrontCandle() {
    if (frontCandleLit && frontFlame) {
        frontCandleLit = false;
        frontFlame.classList.add('extinguished');
        
        // Create mini confetti celebration
        for (let i = 0; i < 50; i++) {
            const miniConf = document.createElement('div');
            miniConf.innerHTML = '✨';
            miniConf.style.position = 'fixed';
            miniConf.style.left = (window.innerWidth / 2) + (Math.random() - 0.5) * 200 + 'px';
            miniConf.style.top = (window.innerHeight / 2) + (Math.random() - 0.5) * 150 + 'px';
            miniConf.style.fontSize = Math.random() * 20 + 15 + 'px';
            miniConf.style.pointerEvents = 'none';
            miniConf.style.zIndex = '9999';
            miniConf.style.animation = 'floatUp 0.8s ease-out forwards';
            document.body.appendChild(miniConf);
            setTimeout(() => miniConf.remove(), 1000);
        }
    }
}

if (frontCandle) {
    frontCandle.addEventListener('click', blowFrontCandle);
}

if (resetFrontCandle) {
    resetFrontCandle.addEventListener('click', () => {
        if (frontFlame) {
            frontCandleLit = true;
            frontFlame.classList.remove('extinguished');
        }
    });
}

// Music control
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

if (bgMusic) bgMusic.volume = 0.4;

document.body.addEventListener('click', function initMusic() {
    if (bgMusic) bgMusic.play().catch(e => console.log("Click to play music"));
    document.body.removeEventListener('click', initMusic);
});

if (musicBtn) {
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (bgMusic && bgMusic.paused) {
            bgMusic.play();
            musicBtn.innerHTML = '<i class="fas fa-music"></i><span>Music</span>';
        } else if (bgMusic) {
            bgMusic.pause();
            musicBtn.innerHTML = '<i class="fas fa-volume-mute"></i><span>Music</span>';
        }
    });
}

// Initialize everything
window.addEventListener('load', () => {
    setTimeout(typeWriter, 800);
    createHearts();
    createConfetti();
    generatePhotoGrid();
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && photoModal && photoModal.style.display === 'flex') {
            photoModal.style.display = 'none';
        }
    });
});

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatHeart {
        0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
    @keyframes floatUp {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-100px) scale(0.5); opacity: 0; }
    }
`;
document.head.appendChild(style);