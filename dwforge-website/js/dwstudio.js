// ===== DWSTUDIO SPECIFIC JAVASCRIPT =====

// Initialize DWSTUDIO when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDWStudio();
});

// Main initialization function
function initializeDWStudio() {
    setupPortfolioFilter();
    setupSmoothAnimations();
    setupFormInteractions();
    setupMobileMenu();
    setupScrollEffects();
    setupHoverEffects();
    setupParallaxEffects();
    initializeIntersectionObserver();
}

// ===== PORTFOLIO FILTER =====
function setupPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Add filter animation
            addFilterAnimation();
        });
    });
}

function addFilterAnimation() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    portfolioGrid.style.opacity = '0.7';
    portfolioGrid.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        portfolioGrid.style.opacity = '1';
        portfolioGrid.style.transform = 'translateY(0)';
        portfolioGrid.style.transition = 'all 0.4s ease';
    }, 100);
}

// ===== SMOOTH ANIMATIONS =====
function setupSmoothAnimations() {
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes scaleIn {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        .animate-fade-up {
            animation: fadeInUp 0.8s ease-out;
        }
        
        .animate-fade-left {
            animation: fadeInLeft 0.8s ease-out;
        }
        
        .animate-fade-right {
            animation: fadeInRight 0.8s ease-out;
        }
        
        .animate-scale-in {
            animation: scaleIn 0.6s ease-out;
        }
    `;
    document.head.appendChild(style);
}

// ===== FORM INTERACTIONS =====
function setupFormInteractions() {
    const form = document.querySelector('.dwstudio-form');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    
    // Enhanced input interactions
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
            addInputGlow(this);
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
            removeInputGlow(this);
        });
        
        input.addEventListener('input', function() {
            validateFieldRealTime(this);
        });
    });
    
    // Checkbox interactions
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            animateCheckbox(this);
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission(this);
    });
}

function addInputGlow(input) {
    input.style.boxShadow = '0 0 0 3px rgba(0, 123, 255, 0.1), 0 4px 15px rgba(0, 123, 255, 0.1)';
    input.style.transform = 'translateY(-2px)';
}

function removeInputGlow(input) {
    input.style.boxShadow = '';
    input.style.transform = 'translateY(0)';
}

function validateFieldRealTime(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove previous validation
    field.style.borderColor = '#E9ECEF';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    }
    
    // Apply validation styles
    if (value && isValid) {
        field.style.borderColor = '#28A745';
        field.style.boxShadow = '0 0 0 3px rgba(40, 167, 69, 0.1)';
    } else if (value && !isValid) {
        field.style.borderColor = '#DC3545';
        field.style.boxShadow = '0 0 0 3px rgba(220, 53, 69, 0.1)';
    }
    
    return isValid;
}

function animateCheckbox(checkbox) {
    const checkmark = checkbox.nextElementSibling;
    if (checkbox.checked) {
        checkmark.style.transform = 'scale(1.2)';
        setTimeout(() => {
            checkmark.style.transform = 'scale(1)';
        }, 150);
    }
}

function handleFormSubmission(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateFieldRealTime(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Por favor, preencha todos os campos obrigatórios corretamente.', 'error');
        return;
    }
    
    // Show loading state
    submitBtn.innerHTML = 'Enviando...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    
    // Add loading animation
    const loader = document.createElement('div');
    loader.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #ffffff;
        border-top: 2px solid transparent;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        display: inline-block;
        margin-right: 10px;
    `;
    
    submitBtn.insertBefore(loader, submitBtn.firstChild);
    
    // Add spin animation
    const spinStyle = document.createElement('style');
    spinStyle.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(spinStyle);
    
    // Simulate form submission
    setTimeout(() => {
        // Remove loader
        loader.remove();
        spinStyle.remove();
        
        // Reset form
        form.reset();
        
        // Show success state
        submitBtn.innerHTML = 'Proposta Enviada!';
        submitBtn.style.background = '#28A745';
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            submitBtn.style.background = '';
        }, 3000);
        
        // Show success notification
        showNotification('Proposta enviada com sucesso! Entraremos em contato em breve.', 'success');
        
        // Add celebration effect
        createCelebrationEffect();
    }, 2500);
}

function createCelebrationEffect() {
    const colors = ['#007BFF', '#28A745', '#FFC107', '#DC3545', '#6F42C1'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: 50%;
            left: 50%;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            animation: confetti-fall 3s ease-out forwards;
        `;
        
        confetti.style.setProperty('--random-x', (Math.random() - 0.5) * 1000 + 'px');
        confetti.style.setProperty('--random-y', Math.random() * 1000 + 'px');
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
    
    // Add confetti animation
    const confettiStyle = document.createElement('style');
    confettiStyle.textContent = `
        @keyframes confetti-fall {
            0% {
                transform: translate(-50%, -50%) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translate(calc(-50% + var(--random-x)), calc(-50% + var(--random-y))) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(confettiStyle);
    
    setTimeout(() => confettiStyle.remove(), 3000);
}

// ===== MOBILE MENU =====
function setupMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.dwstudio-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            menu.classList.toggle('active');
            toggle.classList.toggle('active');
            
            // Animate hamburger
            const spans = toggle.querySelectorAll('span');
            if (toggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'rotate(0) translate(0, 0)';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'rotate(0) translate(0, 0)';
            }
        });
        
        // Close menu when clicking on links
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                toggle.classList.remove('active');
                
                const spans = toggle.querySelectorAll('span');
                spans[0].style.transform = 'rotate(0) translate(0, 0)';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'rotate(0) translate(0, 0)';
            });
        });
    }
    
    // Add mobile menu styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .dwstudio-menu {
                position: fixed;
                top: 90px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 90px);
                background: rgba(255, 255, 255, 0.98);
                backdrop-filter: blur(20px);
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                padding-top: 3rem;
                transition: left 0.4s ease;
                z-index: 998;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            }
            
            .dwstudio-menu.active {
                left: 0;
            }
            
            .dwstudio-menu .nav-link {
                margin: 1.5rem 0;
                font-size: 1.1rem;
                padding: 1rem 2rem;
                border-radius: 25px;
                transition: all 0.3s ease;
            }
            
            .dwstudio-menu .nav-link:hover {
                background: #F8F9FA;
                transform: translateX(10px);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== SCROLL EFFECTS =====
function setupScrollEffects() {
    const header = document.querySelector('.dwstudio-header');
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Parallax effect for floating shapes
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = -(scrolled * speed);
            shape.style.transform = `translate(0, ${yPos}px)`;
        });
    });
}

// ===== HOVER EFFECTS =====
function setupHoverEffects() {
    // Portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            addPortfolioGlow(this);
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            removePortfolioGlow(this);
        });
        
        // Click effect
        item.addEventListener('click', function() {
            showProjectModal(this);
        });
    });
    
    // Service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-15px) scale(1.02)';
            }
            addServiceGlow(this);
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0) scale(1)';
            } else {
                this.style.transform = 'scale(1.05)';
            }
            removeServiceGlow(this);
        });
    });
    
    // Buttons
    const buttons = document.querySelectorAll('.studio-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function addPortfolioGlow(item) {
    item.style.boxShadow = '0 25px 60px rgba(0, 123, 255, 0.2)';
}

function removePortfolioGlow(item) {
    item.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
}

function addServiceGlow(card) {
    card.style.boxShadow = '0 25px 60px rgba(0, 123, 255, 0.15)';
}

function removeServiceGlow(card) {
    card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
}

function showProjectModal(item) {
    const title = item.querySelector('.portfolio-info h4').textContent;
    const description = item.querySelector('.portfolio-info p').textContent;
    
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: modal-fade-in 0.3s ease-out;
        backdrop-filter: blur(10px);
    `;
    
    modal.innerHTML = `
        <div style="
            background: #FFFFFF;
            border-radius: 20px;
            padding: 3rem;
            max-width: 600px;
            width: 90%;
            text-align: center;
            animation: modal-slide-up 0.4s ease-out;
            box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
        ">
            <h3 style="
                font-family: 'Playfair Display', serif;
                font-size: 2rem;
                color: #212529;
                margin-bottom: 1rem;
            ">${title}</h3>
            <p style="
                color: #6C757D;
                margin-bottom: 2rem;
                line-height: 1.6;
                font-size: 1.1rem;
            ">${description}</p>
            <p style="
                color: #495057;
                margin-bottom: 3rem;
                font-style: italic;
            ">Este é um projeto de demonstração. Em breve, mais detalhes estarão disponíveis.</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button onclick="this.closest('.project-modal').remove()" style="
                    background: #6C757D;
                    color: #FFFFFF;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 25px;
                    font-family: 'Lato', sans-serif;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">Fechar</button>
                <button onclick="scrollToSection('contact'); this.closest('.project-modal').remove()" style="
                    background: #007BFF;
                    color: #FFFFFF;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 25px;
                    font-family: 'Lato', sans-serif;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">Solicitar Orçamento</button>
            </div>
        </div>
    `;
    
    modal.className = 'project-modal';
    document.body.appendChild(modal);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Add modal animations
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        @keyframes modal-fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes modal-slide-up {
            from {
                opacity: 0;
                transform: translateY(50px) scale(0.9);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
    `;
    document.head.appendChild(modalStyle);
    
    setTimeout(() => modalStyle.remove(), 1000);
}

// ===== PARALLAX EFFECTS =====
function setupParallaxEffects() {
    const showcaseItems = document.querySelectorAll('.showcase-item');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        showcaseItems.forEach((item, index) => {
            const speed = 0.05 + (index * 0.02);
            const yPos = scrolled * speed;
            item.style.transform = `translateY(${yPos}px) rotate(${yPos * 0.1}deg)`;
        });
    });
    
    // Mouse parallax effect
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        showcaseItems.forEach((item, index) => {
            const speed = 10 + (index * 5);
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            item.style.transform += ` translate(${x}px, ${y}px)`;
        });
    });
}

// ===== INTERSECTION OBSERVER =====
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add appropriate animation class
                if (element.classList.contains('portfolio-item')) {
                    element.classList.add('animate-fade-up');
                } else if (element.classList.contains('service-card')) {
                    element.classList.add('animate-scale-in');
                } else if (element.classList.contains('stat-item')) {
                    element.classList.add('animate-fade-up');
                    animateStatNumber(element);
                } else {
                    element.classList.add('animate-fade-up');
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToObserve = document.querySelectorAll(
        '.portfolio-item, .service-card, .stat-item, .contact-method, .value-item'
    );
    
    elementsToObserve.forEach(el => {
        observer.observe(el);
    });
}

function animateStatNumber(statItem) {
    const numberElement = statItem.querySelector('.stat-number');
    const targetText = numberElement.textContent;
    
    // Extract number from text
    const targetNumber = parseInt(targetText.replace(/\D/g, ''));
    const suffix = targetText.replace(/\d/g, '');
    
    if (isNaN(targetNumber)) return;
    
    let currentNumber = 0;
    const increment = targetNumber / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= targetNumber) {
            currentNumber = targetNumber;
            clearInterval(timer);
        }
        
        numberElement.textContent = Math.floor(currentNumber) + suffix;
    }, stepTime);
}

// ===== UTILITY FUNCTIONS =====

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.dwstudio-header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Show notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `dwstudio-notification notification-${type}`;
    
    const colors = {
        success: '#28A745',
        error: '#DC3545',
        info: '#007BFF'
    };
    
    const icons = {
        success: '✓',
        error: '✗',
        info: 'ℹ'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 120px;
        right: 30px;
        background: #FFFFFF;
        border-left: 4px solid ${colors[type] || colors.info};
        color: #212529;
        padding: 1.5rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.4s ease;
        max-width: 350px;
        font-family: 'Source Sans Pro', sans-serif;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 1rem;">
            <div style="
                width: 24px;
                height: 24px;
                background: ${colors[type] || colors.info};
                color: #FFFFFF;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.8rem;
                font-weight: bold;
                flex-shrink: 0;
            ">${icons[type] || icons.info}</div>
            <div>
                <div style="font-weight: 500; margin-bottom: 0.25rem; color: #212529;">
                    ${type === 'success' ? 'Sucesso!' : type === 'error' ? 'Erro!' : 'Informação'}
                </div>
                <div style="color: #6C757D; font-size: 0.95rem; line-height: 1.4;">
                    ${message}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 400);
    }, 5000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 400);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.project-modal');
        modals.forEach(modal => modal.remove());
    }
    
    // Ctrl + Enter to submit form
    if (e.ctrlKey && e.key === 'Enter') {
        const form = document.querySelector('.dwstudio-form');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }
});

// Smooth page transitions
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
});

// Initialize smooth entrance animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

