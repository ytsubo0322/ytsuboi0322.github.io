// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                updateActiveNavLink(href);
            }
        }
    });
});

// Update active navigation link
function updateActiveNavLink(sectionId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
        }
    });
}

// Scroll event listener
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    if (currentSection) {
        updateActiveNavLink(`#${currentSection}`);
    }
});

// Terminal animation on page load
window.addEventListener('load', () => {
    const terminalLines = document.querySelectorAll('.terminal-line');
    terminalLines.forEach((line, index) => {
        if (line.classList.contains('typing')) {
            line.style.animationDelay = `${index * 0.3}s`;
        }
    });
});

// Add glitch effect on click
document.querySelectorAll('.glitch').forEach(element => {
    element.addEventListener('click', () => {
        element.style.animation = 'glitch 0.3s';
        setTimeout(() => {
            element.style.animation = '';
        }, 300);
    });
});

// Matrix-like text effect on hover
const terminalBody = document.querySelector('.terminal-body');
if (terminalBody) {
    terminalBody.addEventListener('mouseenter', () => {
        const lines = terminalBody.querySelectorAll('.terminal-line');
        lines.forEach(line => {
            const chars = line.textContent.split('');
            line.textContent = '';
            chars.forEach((char, index) => {
                setTimeout(() => {
                    line.textContent += char;
                }, index * 20);
            });
        });
    });
}

// Easter egg: Konami code for secret message
let konamiCode = [];
const secretCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

window.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === secretCode.join(',')) {
        activateSecretMode();
    }
});

function activateSecretMode() {
    document.body.style.filter = 'hue-rotate(180deg)';
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: #00ff88;
        padding: 2rem;
        border-radius: 8px;
        border: 2px solid #00ff88;
        z-index: 10000;
        text-align: center;
        font-family: 'Courier New', monospace;
        font-size: 1.2rem;
        box-shadow: 0 0 40px rgba(0, 255, 136, 0.5);
    `;
    message.textContent = '🔒 You found the secret! Hacker mindset unlocked! 🔒';
    document.body.appendChild(message);
    
    setTimeout(() => {
        document.body.style.filter = '';
        message.remove();
    }, 3000);
}

console.log('%c🔒 Security Portfolio 🔒', 'color: #00ff88; font-size: 2rem; font-weight: bold; text-shadow: 0 0 10px #00ff88;');
console.log('%cWelcome to the security realm!', 'color: #00d4ff; font-size: 1rem;');
console.log('%cDon\'t just look around, dig deeper if you dare! 👀', 'color: #ff006e; font-size: 0.9rem;');
