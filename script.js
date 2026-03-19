// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
    personName: 'Your Name', // Change this to the person's name
    messages: [
        'On this special day, I want you to know how much you mean to me.',
        'Every moment with you is a treasure I hold close to my heart.',
        'Your smile lights up my darkest days.',
        'I fall in love with you more and more each passing day.',
        'Thank you for being the most amazing person in my life.',
        'Here\'s to a year filled with endless love and beautiful memories.',
        'You are my greatest blessing. Happy Birthday! 🎉❤️'
    ]
};

// ============================================
// INITIALIZE PAGE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    updatePersonName();
    createParticles();
    initGalleryAnimations();
    initTypingAnimation();
    initEventListeners();
    initScrollAnimations();
    playBackgroundMusic();
});

// ============================================
// UPDATE PERSON NAME
// ============================================
function updatePersonName() {
    document.querySelectorAll('.name-text').forEach(el => {
        el.textContent = `${CONFIG.personName} ❤️`;
    });
    document.querySelector('.author-name').textContent = 'Your Name';
}

// ============================================
// CREATE PARTICLES
// ============================================
function createParticles() {
    const container = document.querySelector('.particles-container');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(particle);
    }
}

// ============================================
// GALLERY ANIMATIONS
// ============================================
function initGalleryAnimations() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            delay: index * 0.1
        });

        item.addEventListener('click', () => openImageModal(item));
    });
}

function openImageModal(item) {
    const modal = document.getElementById('image-modal');
    const img = item.querySelector('img');
    const modalImage = document.getElementById('modal-image');
    const caption = document.getElementById('modal-caption');

    modalImage.src = item.dataset.image;
    caption.textContent = item.dataset.caption;

    modal.classList.remove('hidden');
    playClickSound();

    // Add glow effect
    gsap.to(modalImage, {
        filter: 'drop-shadow(0 0 30px rgba(255, 105, 180, 0.8))',
        duration: 0.5
    });
}

document.querySelector('.close-image-modal').addEventListener('click', () => {
    document.getElementById('image-modal').classList.add('hidden');
});

document.getElementById('image-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('image-modal')) {
        document.getElementById('image-modal').classList.add('hidden');
    }
});

// ============================================
// TYPING ANIMATION
// ============================================
function initTypingAnimation() {
    const fullMessage = CONFIG.messages.join(' ');
    const typedElement = document.getElementById('typed-message');
    let index = 0;

    // Trigger typing when section comes into view
    gsap.to({}, {
        scrollTrigger: {
            trigger: '#message',
            start: 'top 60%',
            onEnter: () => {
                if (index === 0) {
                    typeMessage();
                }
            }
        }
    });

    function typeMessage() {
        if (index < fullMessage.length) {
            typedElement.textContent += fullMessage.charAt(index);
            index++;
            setTimeout(typeMessage, 30);
        }
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    // Section headers animation
    gsap.utils.toArray('section').forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 60%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            opacity: 0,
            y: 50
        });
    });

    // Timeline animations
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%'
            },
            duration: 0.8,
            x: item.classList.contains('left') ? -100 : 100,
            opacity: 0
        });
    });
}

// ============================================
// EVENT LISTENERS
// ============================================
function initEventListeners() {
    // Surprise button
    document.getElementById('surprise-btn').addEventListener('click', triggerSurprise);
    document.getElementById('close-modal').addEventListener('click', closeSurpriseModal);

    // Close modal on outside click
    document.getElementById('surprise-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('surprise-modal')) {
            closeSurpriseModal();
        }
    });
}

// ============================================
// SURPRISE FEATURE
// ============================================
function triggerSurprise() {
    playClickSound();
    const modal = document.getElementById('surprise-modal');
    modal.classList.remove('hidden');

    // Trigger confetti
    triggerConfetti();

    // Play surprise music
    playBirthdayTone();

    // Animate hearts in modal
    const hearts = document.querySelectorAll('.modal-heart');
    hearts.forEach((heart, index) => {
        gsap.from(heart, {
            duration: 0.8,
            y: -50,
            opacity: 0,
            delay: index * 0.15
        });
    });
}

function closeSurpriseModal() {
    document.getElementById('surprise-modal').classList.add('hidden');
}

// ============================================
// CONFETTI ANIMATION
// ============================================
function triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.classList.add('active');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    const confettiPieces = 100;

    for (let i = 0; i < confettiPieces; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 3 + 2,
            speedX: Math.random() * 8 - 4,
            speedY: Math.random() * 5 + 5,
            rotation: Math.random() * Math.PI * 2,
            color: ['#ff69b4', '#ff1744', '#ffd700', '#ff1744'][Math.floor(Math.random() * 4)]
        });
    }

    let animationTime = 0;
    const maxTime = 3000; // 3 seconds

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach(piece => {
            piece.x += piece.speedX;
            piece.y += piece.speedY;
            piece.speedY += 0.1; // gravity
            piece.rotation += 0.1;

            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation);
            ctx.fillStyle = piece.color;
            ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
            ctx.restore();
        });

        animationTime += 16;

        if (animationTime < maxTime) {
            requestAnimationFrame(animateConfetti);
        } else {
            canvas.classList.remove('active');
        }
    }

    animateConfetti();
}

// ============================================
// SOUND EFFECTS
// ============================================
function playClickSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function playBackgroundMusic() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Play a soft romantic melody on page load
    const notes = [
        { freq: 261.63, duration: 0.5 }, // C
        { freq: 329.63, duration: 0.5 }, // E
        { freq: 392.0, duration: 0.5 },  // G
        { freq: 329.63, duration: 0.5 }, // E
        { freq: 349.23, duration: 1.0 }  // F
    ];

    let time = audioContext.currentTime;
    notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';

        gain.gain.setValueAtTime(0.1, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + note.duration);

        oscillator.start(time);
        oscillator.stop(time + note.duration);

        time += note.duration;
    });
}

function playBirthdayTone() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const melody = [
        { freq: 349.23, duration: 0.3 },  // F
        { freq: 392.0, duration: 0.3 },   // G
        { freq: 523.25, duration: 0.6 },  // C5
        { freq: 493.88, duration: 0.3 },  // B
        { freq: 523.25, duration: 0.3 },  // C5
        { freq: 587.33, duration: 1.0 }   // D5
    ];

    let time = audioContext.currentTime;
    melody.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';

        gain.gain.setValueAtTime(0.2, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + note.duration);

        oscillator.start(time);
        oscillator.stop(time + note.duration);

        time += note.duration;
    });
}

// ============================================
// WINDOW RESIZE
// ============================================
window.addEventListener('resize', () => {
    gsap.utils.toArray('[class*="trigger"]').forEach(trigger => {
        ScrollTrigger.getAll().forEach(t => t.kill());
        ScrollTrigger.create();
    });
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        document.getElementById('image-modal').classList.add('hidden');
        document.getElementById('surprise-modal').classList.add('hidden');
    }
});