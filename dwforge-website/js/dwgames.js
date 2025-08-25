// ===== DWGAMES SPECIFIC JAVASCRIPT =====

// Initialize DWGAMES when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDWGames();
});

// Main initialization function
function initializeDWGames() {
    setupPixelEffects();
    setupGameInteractions();
    setupRetroSounds();
    setupGlitchEffects();
    setupMobileMenu();
    setupFormValidation();
    setupScrollAnimations();
    initializePixelAnimations();
}

// ===== PIXEL EFFECTS =====
function setupPixelEffects() {
    // Add pixel rendering to all images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.imageRendering = 'pixelated';
        img.style.imageRendering = '-moz-crisp-edges';
        img.style.imageRendering = 'crisp-edges';
    });
    
    // Create floating pixels effect
    createFloatingPixels();
    
    // Setup button hover effects
    setupButtonEffects();
}

function createFloatingPixels() {
    const pixelContainer = document.createElement('div');
    pixelContainer.className = 'floating-pixels';
    pixelContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    document.body.appendChild(pixelContainer);
    
    // Create individual pixels
    for (let i = 0; i < 20; i++) {
        createFloatingPixel(pixelContainer);
    }
}

function createFloatingPixel(container) {
    const pixel = document.createElement('div');
    const colors = ['#00FF41', '#E94560', '#0F3460', '#F39C12'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    pixel.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: ${color};
        opacity: 0.6;
        animation: float-pixel ${5 + Math.random() * 10}s linear infinite;
    `;
    
    pixel.style.left = Math.random() * 100 + '%';
    pixel.style.animationDelay = Math.random() * 5 + 's';
    
    container.appendChild(pixel);
    
    // Add CSS animation
    if (!document.querySelector('#pixel-animations')) {
        const style = document.createElement('style');
        style.id = 'pixel-animations';
        style.textContent = `
            @keyframes float-pixel {
                0% {
                    transform: translateY(100vh) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 0.6;
                }
                90% {
                    opacity: 0.6;
                }
                100% {
                    transform: translateY(-10px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function setupButtonEffects() {
    const buttons = document.querySelectorAll('.pixel-btn, .nav-btn, .play-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            createButtonParticles(this);
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('click', function() {
            createClickEffect(this);
        });
    });
}

function createButtonParticles(button) {
    const rect = button.getBoundingClientRect();
    const particles = 5;
    
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 3px;
            height: 3px;
            background: #00FF41;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            animation: particle-burst 0.6s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 600);
    }
    
    // Add particle animation if not exists
    if (!document.querySelector('#particle-animations')) {
        const style = document.createElement('style');
        style.id = 'particle-animations';
        style.textContent = `
            @keyframes particle-burst {
                0% {
                    transform: scale(1) translate(0, 0);
                    opacity: 1;
                }
                100% {
                    transform: scale(0) translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createClickEffect(element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    
    ripple.style.cssText = `
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        background: radial-gradient(circle, rgba(0,255,65,0.3) 0%, transparent 70%);
        border-radius: inherit;
        animation: click-ripple 0.4s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 400);
    
    // Add ripple animation
    if (!document.querySelector('#click-animations')) {
        const style = document.createElement('style');
        style.id = 'click-animations';
        style.textContent = `
            @keyframes click-ripple {
                0% {
                    transform: scale(0);
                    opacity: 1;
                }
                100% {
                    transform: scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== GAME INTERACTIONS =====
function setupGameInteractions() {
    // Game card hover effects
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            addGlowEffect(this);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            removeGlowEffect(this);
        });
    });
    
    // Play button interactions
    const playButtons = document.querySelectorAll('.play-btn');
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            showGameLaunchEffect();
        });
    });
    
    // Download button interactions
    const downloadButtons = document.querySelectorAll('.game-actions .pixel-btn');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('DOWNLOAD')) {
                simulateDownload(this);
            } else if (this.textContent.includes('DEMO')) {
                showDemoModal();
            }
        });
    });
}

function addGlowEffect(element) {
    element.style.boxShadow = '0 0 30px rgba(0, 255, 65, 0.4), 0 0 60px rgba(233, 69, 96, 0.2)';
}

function removeGlowEffect(element) {
    element.style.boxShadow = '';
}

function showGameLaunchEffect() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #0D1117;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: game-launch 2s ease-in-out;
    `;
    
    overlay.innerHTML = `
        <div style="text-align: center; color: #00FF41; font-family: 'Press Start 2P', monospace;">
            <div style="font-size: 2rem; margin-bottom: 2rem; animation: pulse 1s infinite;">LOADING GAME...</div>
            <div style="width: 300px; height: 20px; border: 2px solid #00FF41; position: relative;">
                <div style="width: 0%; height: 100%; background: #00FF41; animation: loading-bar 2s ease-in-out;"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.animation = 'fade-out 0.5s ease-out';
        setTimeout(() => overlay.remove(), 500);
        showNotification('Jogo carregado! (Demo)', 'success');
    }, 2000);
    
    // Add loading animations
    if (!document.querySelector('#loading-animations')) {
        const style = document.createElement('style');
        style.id = 'loading-animations';
        style.textContent = `
            @keyframes game-launch {
                0% { opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { opacity: 1; }
            }
            
            @keyframes loading-bar {
                0% { width: 0%; }
                100% { width: 100%; }
            }
            
            @keyframes fade-out {
                0% { opacity: 1; }
                100% { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

function simulateDownload(button) {
    const originalText = button.innerHTML;
    button.innerHTML = 'BAIXANDO...';
    button.disabled = true;
    button.style.opacity = '0.7';
    
    // Simulate download progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            button.innerHTML = 'CONCLUÍDO!';
            button.style.background = '#27AE60';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
                button.style.opacity = '1';
                button.style.background = '';
                showNotification('Download concluído!', 'success');
            }, 2000);
        } else {
            button.innerHTML = `${Math.floor(progress)}%`;
        }
    }, 200);
}

function showDemoModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(13, 17, 23, 0.9);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: modal-appear 0.3s ease-out;
    `;
    
    modal.innerHTML = `
        <div style="
            background: #1A1A2E;
            border: 3px solid #00FF41;
            padding: 3rem;
            text-align: center;
            max-width: 500px;
            color: #00FF41;
            font-family: 'Press Start 2P', monospace;
        ">
            <h3 style="margin-bottom: 2rem; color: #E94560;">DEMO DISPONÍVEL</h3>
            <p style="margin-bottom: 2rem; line-height: 1.6; font-size: 0.8rem;">
                A versão demo estará disponível em breve! 
                Cadastre-se para ser notificado quando for lançada.
            </p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button onclick="this.closest('.modal').remove()" style="
                    background: #E94560;
                    color: #0D1117;
                    border: none;
                    padding: 1rem 2rem;
                    font-family: inherit;
                    font-size: 0.7rem;
                    cursor: pointer;
                ">FECHAR</button>
                <button onclick="scrollToSection('contact'); this.closest('.modal').remove()" style="
                    background: #00FF41;
                    color: #0D1117;
                    border: none;
                    padding: 1rem 2rem;
                    font-family: inherit;
                    font-size: 0.7rem;
                    cursor: pointer;
                ">NOTIFICAR-ME</button>
            </div>
        </div>
    `;
    
    modal.className = 'modal';
    document.body.appendChild(modal);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Add modal animation
    if (!document.querySelector('#modal-animations')) {
        const style = document.createElement('style');
        style.id = 'modal-animations';
        style.textContent = `
            @keyframes modal-appear {
                0% {
                    opacity: 0;
                    transform: scale(0.8);
                }
                100% {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== RETRO SOUNDS =====
function setupRetroSounds() {
    // Create audio context for retro sounds
    let audioContext;
    
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.log('Web Audio API not supported');
        return;
    }
    
    // Button click sound
    const buttons = document.querySelectorAll('.pixel-btn, .nav-btn, .play-btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => playBeep(audioContext, 800, 0.1));
    });
    
    // Hover sound
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => playBeep(audioContext, 400, 0.05));
    });
}

function playBeep(audioContext, frequency, duration) {
    if (!audioContext) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// ===== GLITCH EFFECTS =====
function setupGlitchEffects() {
    const glitchElements = document.querySelectorAll('.glitch');
    
    glitchElements.forEach(element => {
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance
                triggerGlitch(element);
            }
        }, 2000);
    });
}

function triggerGlitch(element) {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = 'glitch-effect 0.3s ease-in-out';
    
    setTimeout(() => {
        element.style.animation = '';
    }, 300);
    
    // Add glitch animation if not exists
    if (!document.querySelector('#glitch-animations')) {
        const style = document.createElement('style');
        style.id = 'glitch-animations';
        style.textContent = `
            @keyframes glitch-effect {
                0%, 100% { transform: translate(0); }
                20% { transform: translate(-2px, 2px); }
                40% { transform: translate(-2px, -2px); }
                60% { transform: translate(2px, 2px); }
                80% { transform: translate(2px, -2px); }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== MOBILE MENU =====
function setupMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.dwgames-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            menu.classList.toggle('active');
            toggle.classList.toggle('active');
        });
        
        // Close menu when clicking on links
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                toggle.classList.remove('active');
            });
        });
    }
    
    // Add mobile menu styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .dwgames-menu {
                position: fixed;
                top: 80px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 80px);
                background: rgba(26, 26, 46, 0.98);
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                padding-top: 2rem;
                transition: left 0.3s ease;
                z-index: 998;
            }
            
            .dwgames-menu.active {
                left: 0;
            }
            
            .dwgames-menu .nav-btn {
                margin: 1rem 0;
                width: 200px;
                text-align: center;
            }
            
            .mobile-menu-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .mobile-menu-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-menu-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== FORM VALIDATION =====
function setupFormValidation() {
    const form = document.querySelector('.dwgames-form');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('input', () => validateField(input));
        input.addEventListener('blur', () => validateField(input));
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            submitForm(form);
        } else {
            showNotification('Por favor, corrija os erros no formulário', 'error');
        }
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove previous validation
    field.style.borderColor = '#00FF41';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    }
    
    // Apply validation styles
    if (!isValid) {
        field.style.borderColor = '#E74C3C';
        field.style.boxShadow = '0 0 10px rgba(231, 76, 60, 0.3)';
    } else if (value) {
        field.style.borderColor = '#27AE60';
        field.style.boxShadow = '0 0 10px rgba(39, 174, 96, 0.3)';
    }
    
    return isValid;
}

function submitForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>ENVIANDO...</span>';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        form.reset();
        submitBtn.innerHTML = '<span>ENVIADO!</span>';
        submitBtn.style.background = '#27AE60';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        }, 3000);
        
        showNotification('Mensagem enviada com sucesso!', 'success');
    }, 2000);
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    const animatedElements = document.querySelectorAll(
        '.game-card, .stat-card, .platform-card, .contact-card, .news-item'
    );
    
    animatedElements.forEach(el => observer.observe(el));
    
    // Add scroll animation styles
    const style = document.createElement('style');
    style.textContent = `
        .game-card, .stat-card, .platform-card, .contact-card, .news-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .game-card.animate-in, .stat-card.animate-in, 
        .platform-card.animate-in, .contact-card.animate-in, 
        .news-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .game-card:nth-child(2).animate-in { transition-delay: 0.2s; }
        .game-card:nth-child(3).animate-in { transition-delay: 0.4s; }
        .game-card:nth-child(4).animate-in { transition-delay: 0.6s; }
    `;
    document.head.appendChild(style);
}

// ===== PIXEL ANIMATIONS =====
function initializePixelAnimations() {
    // Animate pixel scenes
    animatePixelScenes();
    
    // Setup character animations
    setupCharacterAnimations();
}

function animatePixelScenes() {
    const scenes = document.querySelectorAll('.pixel-scene');
    
    scenes.forEach(scene => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startSceneAnimation(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(scene);
    });
}

function startSceneAnimation(scene) {
    const elements = scene.querySelectorAll('[class*="pixel-"]');
    elements.forEach(element => {
        element.style.animationPlayState = 'running';
    });
}

function setupCharacterAnimations() {
    const character = document.querySelector('.pixel-character');
    if (character) {
        character.addEventListener('click', function() {
            this.style.animation = 'character-jump 0.5s ease-out';
            setTimeout(() => {
                this.style.animation = 'character-move 3s ease-in-out infinite';
            }, 500);
        });
    }
}

// ===== UTILITY FUNCTIONS =====

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.dwgames-header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Show notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `dwgames-notification notification-${type}`;
    
    const colors = {
        success: '#27AE60',
        error: '#E74C3C',
        info: '#3498DB'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #1A1A2E;
        border: 2px solid ${colors[type] || colors.info};
        color: ${colors[type] || colors.info};
        padding: 1rem 1.5rem;
        font-family: 'Press Start 2P', monospace;
        font-size: 0.7rem;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span>${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Konami code easter egg
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    window.konamiSequence = window.konamiSequence || [];
    
    window.konamiSequence.push(e.keyCode);
    if (window.konamiSequence.length > konamiCode.length) {
        window.konamiSequence.shift();
    }
    
    if (window.konamiSequence.join(',') === konamiCode.join(',')) {
        activateKonamiMode();
        window.konamiSequence = [];
    }
});

function activateKonamiMode() {
    showNotification('KONAMI CODE ATIVADO! 🎮', 'success');
    
    // Add special effects
    document.body.style.animation = 'rainbow-bg 2s ease-in-out infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow-bg {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Remove effect after 10 seconds
    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 10000);
}

