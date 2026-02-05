// Get DOM elements
const envelopeWrapper = document.getElementById('envelopeWrapper');
const cardContainer = document.getElementById('cardContainer');
const buttons = document.querySelectorAll('.btn');

// Envelope opening functionality
let envelopeOpened = false;

envelopeWrapper.addEventListener('click', function() {
    if (!envelopeOpened) {
        envelopeOpened = true;
        envelopeWrapper.classList.add('opened');
        
        // Show card after envelope animation
        setTimeout(() => {
            cardContainer.classList.add('visible');
        }, 400);
    }
});

// Button click handlers
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const answer = this.getAttribute('data-answer');
        celebrate(answer);
    });
});

// Celebration function with confetti and fireworks
function celebrate(answer) {
    // Add celebrating class to body
    document.body.classList.add('celebrating');
    
    // Different celebration intensity based on answer
    if (answer === 'yes') {
        // Sweet celebration
        launchConfetti(3, 0.5);
        createHearts(15);
    } else if (answer === 'hell-yes') {
        // Epic celebration
        launchConfetti(8, 1);
        createHearts(30);
        fireworks(5);
    }
    
    // Remove celebrating class after animation
    setTimeout(() => {
        document.body.classList.remove('celebrating');
    }, 500);
}

// Confetti launcher using canvas-confetti
function launchConfetti(times, intensity) {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { 
        startVelocity: 30 * intensity, 
        spread: 360, 
        ticks: 60, 
        zIndex: 1000 
    };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * intensity * (timeLeft / duration);
        
        // Launch from left
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#e63946', '#ffb5c2', '#f4a261', '#ff6b9d', '#ffd5e5']
        });
        
        // Launch from right
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#e63946', '#ffb5c2', '#f4a261', '#ff6b9d', '#ffd5e5']
        });
    }, 250);
}

// Fireworks effect
function fireworks(count) {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    
    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        confetti({
            particleCount: 100,
            startVelocity: 45,
            spread: 360,
            origin: {
                x: randomInRange(0.2, 0.8),
                y: randomInRange(0.2, 0.6)
            },
            colors: ['#e63946', '#ffb5c2', '#f4a261', '#ff6b9d', '#ffd5e5', '#fff'],
            shapes: ['circle', 'square'],
            gravity: 1.2,
            scalar: 1.2,
            drift: 0,
            ticks: 200,
            zIndex: 1000
        });
    }, 600 / count);
}

// Create floating hearts
function createHearts(count) {
    const colors = ['#e63946', '#ffb5c2', '#ff6b9d', '#ffd5e5'];
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '100vh';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            heart.textContent = '❤️';
            heart.style.animation = `floatUpHeart ${2 + Math.random() * 2}s ease-out forwards`;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 100);
    }
}

// Add CSS animation for floating hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUpHeart {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add sparkle effect to cursor
let sparkleInterval;

document.addEventListener('mousemove', function(e) {
    clearTimeout(sparkleInterval);
    sparkleInterval = setTimeout(() => {
        createSparkle(e.clientX, e.clientY);
    }, 50);
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.borderRadius = '50%';
    sparkle.style.background = '#f4a261';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1001';
    sparkle.style.animation = 'sparkle 0.6s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 600);
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Prevent accidental clicks while envelope is opening
envelopeWrapper.addEventListener('click', function(e) {
    if (envelopeOpened) {
        e.stopPropagation();
    }
}, true);

console.log('💕 Valentine\'s card loaded! Click the envelope to open it! 💕');
