// ===== HOME PAGE SPECIFIC JAVASCRIPT =====

// Navigation functions for brand buttons
function navigateToDWGames() {
    // Add loading animation to button
    const button = event.target.closest('.dwgames-btn');
    addButtonLoadingState(button);
    
    // Navigate to DWGAMES page
    setTimeout(() => {
        window.location.href = 'dwgames.html';
    }, 500);
}

function navigateToDWStudio() {
    // Add loading animation to button
    const button = event.target.closest('.dwstudio-btn');
    addButtonLoadingState(button);
    
    // Navigate to DWSTUDIO page
    setTimeout(() => {
        window.location.href = 'dwstudio.html';
    }, 500);
}

// Add loading state to buttons
function addButtonLoadingState(button) {
    if (!button) return;
    
    const originalContent = button.innerHTML;
    button.innerHTML = '<span>Carregando...</span>';
    button.style.pointerEvents = 'none';
    
    // Reset after navigation
    setTimeout(() => {
        button.innerHTML = originalContent;
        button.style.pointerEvents = 'auto';
    }, 2000);
}

// ===== HERO SECTION ENHANCEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    initializeHeroEffects();
    initializeBrandCards();
    initializeStatsCounter();
});

// Initialize hero section effects
function initializeHeroEffects() {
    const heroElements = document.querySelectorAll('.graphic-element');
    
    // Add hover effects to graphic elements
    heroElements.forEach((element, index) => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
            this.style.transition = 'all 0.3s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
        
        // Add click effect
        element.addEventListener('click', function() {
            this.style.animation = 'pulse 0.6s ease';
            setTimeout(() => {
                this.style.animation = 'float 6s ease-in-out infinite';
                this.style.animationDelay = `${index * 2}s`;
            }, 600);
        });
    });
    
    // Parallax effect for hero content
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const heroVisual = document.querySelector('.hero-visual');
        
        if (heroContent && heroVisual) {
            heroContent.style.transform = `translateY(${scrolled * 0.1}px)`;
            heroVisual.style.transform = `translateY(${scrolled * -0.1}px)`;
        }
    });
}

// Initialize brand cards interactions
function initializeBrandCards() {
    const brandCards = document.querySelectorAll('.brand-card');
    
    brandCards.forEach(card => {
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
        
        // Add click ripple effect
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(52, 152, 219, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize stats counter animation
function initializeStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateStats();
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    function animateStats() {
        stats.forEach((stat, index) => {
            const text = stat.textContent;
            
            if (text === '∞') {
                // Special animation for infinity symbol
                stat.style.animation = 'pulse 2s ease-in-out infinite';
                return;
            }
            
            if (text.includes('%')) {
                // Animate percentage
                const targetValue = parseInt(text);
                animateNumber(stat, 0, targetValue, 2000, '%');
            } else if (!isNaN(text)) {
                // Animate regular numbers
                const targetValue = parseInt(text);
                animateNumber(stat, 0, targetValue, 1500);
            }
        });
    }
    
    function animateNumber(element, start, end, duration, suffix = '') {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (end - start) * easeOutQuart);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
}

// ===== ENHANCED FORM INTERACTIONS =====
document.addEventListener('DOMContentLoaded', function() {
    enhanceFormInputs();
});

function enhanceFormInputs() {
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
    
    formInputs.forEach(input => {
        // Add floating label effect
        const wrapper = document.createElement('div');
        wrapper.className = 'input-wrapper';
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);
        
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
        });
        
        // Add validation feedback
        input.addEventListener('input', function() {
            validateInput(this);
        });
    });
    
    // Add input wrapper styles
    const style = document.createElement('style');
    style.textContent = `
        .input-wrapper {
            position: relative;
        }
        
        .input-wrapper.focused input,
        .input-wrapper.focused select,
        .input-wrapper.focused textarea {
            border-color: #3498DB;
            box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
        }
        
        .input-wrapper.valid input,
        .input-wrapper.valid select,
        .input-wrapper.valid textarea {
            border-color: #27AE60;
        }
        
        .input-wrapper.invalid input,
        .input-wrapper.invalid select,
        .input-wrapper.invalid textarea {
            border-color: #E74C3C;
        }
        
        .input-wrapper::after {
            content: '';
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            width: 20px;
            height: 20px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .input-wrapper.valid::after {
            content: '✓';
            color: #27AE60;
            opacity: 1;
            font-weight: bold;
        }
        
        .input-wrapper.invalid::after {
            content: '✗';
            color: #E74C3C;
            opacity: 1;
            font-weight: bold;
        }
    `;
    document.head.appendChild(style);
}

function validateInput(input) {
    const wrapper = input.parentNode;
    const value = input.value.trim();
    
    // Remove previous validation classes
    wrapper.classList.remove('valid', 'invalid');
    
    if (!value) return;
    
    let isValid = false;
    
    switch (input.type) {
        case 'email':
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            break;
        case 'text':
            isValid = value.length >= 2;
            break;
        default:
            isValid = value.length > 0;
    }
    
    if (input.tagName === 'TEXTAREA') {
        isValid = value.length >= 10;
    }
    
    if (input.tagName === 'SELECT') {
        isValid = value !== '';
    }
    
    wrapper.classList.add(isValid ? 'valid' : 'invalid');
}

// ===== SCROLL PROGRESS INDICATOR =====
document.addEventListener('DOMContentLoaded', function() {
    createScrollProgress();
});

function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
    
    document.body.appendChild(progressBar);
    
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: rgba(52, 152, 219, 0.1);
            z-index: 10000;
        }
        
        .scroll-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #3498DB, #E74C3C);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        document.querySelector('.scroll-progress-bar').style.width = scrollPercent + '%';
    });
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(e) {
    // Navigate with arrow keys
    if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        scrollToNextSection();
    } else if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        scrollToPrevSection();
    }
});

function scrollToNextSection() {
    const sections = document.querySelectorAll('section[id]');
    const currentScroll = window.pageYOffset;
    
    for (let section of sections) {
        if (section.offsetTop > currentScroll + 100) {
            section.scrollIntoView({ behavior: 'smooth' });
            break;
        }
    }
}

function scrollToPrevSection() {
    const sections = Array.from(document.querySelectorAll('section[id]')).reverse();
    const currentScroll = window.pageYOffset;
    
    for (let section of sections) {
        if (section.offsetTop < currentScroll - 100) {
            section.scrollIntoView({ behavior: 'smooth' });
            break;
        }
    }
}

