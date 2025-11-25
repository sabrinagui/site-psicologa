// ============================================
// SITE PESSOAL - JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSmoothScroll();
    initScrollAnimations();
    initBottomNav();
    initFormHandling();
    initInteractiveCards();
});

// ============================================
// NAVIGATION ACTIVE STATE
// ============================================
function initNavigation() {
    const sidebarIcons = document.querySelectorAll('.sidebar-icon');
    
    sidebarIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            sidebarIcons.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll(`
        .service-card,
        .blog-card,
        .info-card,
        .about-card,
        .weather-widget,
        .download-card,
        .editor-card,
        .date-info-card,
        .profile-tag
    `);

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.5s ease ${index * 0.05}s`;
        observer.observe(el);
    });

    // Add CSS for visible state
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// BOTTOM NAVIGATION
// ============================================
function initBottomNav() {
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const action = this.querySelector('span').textContent.toLowerCase();
            
            if (action !== 'home') {
                e.preventDefault();
                
                switch(action) {
                    case 'like':
                        showNotification('❤️ Obrigada pelo like!', 'success');
                        animateIcon(this.querySelector('i'));
                        break;
                    case 'comment':
                        showNotification('💬 Comentários em breve!', 'info');
                        break;
                    case 'share':
                        shareContent();
                        break;
                    case 'favorite':
                        showNotification('⭐ Adicionado aos favoritos!', 'success');
                        animateIcon(this.querySelector('i'));
                        break;
                    case 'save':
                        showNotification('📌 Salvo com sucesso!', 'success');
                        break;
                }
            }
            
            // Update active state
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function animateIcon(icon) {
    icon.style.transform = 'scale(1.5)';
    setTimeout(() => {
        icon.style.transform = 'scale(1.2)';
    }, 200);
}

function shareContent() {
    if (navigator.share) {
        navigator.share({
            title: 'Sabrina Mesquita - Designer',
            text: 'Confira o portfolio da Sabrina Mesquita!',
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        showNotification('🔗 Link copiado!', 'success');
    }
}

// ============================================
// NOTIFICATIONS
// ============================================
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = message;

    // Styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '70px',
        right: '20px',
        background: type === 'success' ? '#4CAF50' : '#8B7355',
        color: 'white',
        padding: '15px 25px',
        borderRadius: '15px',
        boxShadow: '0 5px 25px rgba(0,0,0,0.2)',
        zIndex: '9999',
        animation: 'slideIn 0.3s ease, slideOut 0.3s ease 2.5s forwards',
        fontFamily: 'Poppins, sans-serif',
        fontSize: '13px'
    });

    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// ============================================
// FORM HANDLING
// ============================================
function initFormHandling() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simulate submission
            setTimeout(() => {
                showNotification('✉️ Mensagem enviada com sucesso!', 'success');
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// ============================================
// INTERACTIVE CARDS
// ============================================
function initInteractiveCards() {
    // Download Card
    const downloadCard = document.querySelector('.download-card');
    if (downloadCard) {
        downloadCard.style.cursor = 'pointer';
        downloadCard.addEventListener('click', () => {
            showNotification('📥 Download iniciado!', 'success');
        });
    }

    // About Card Arrow
    const aboutArrow = document.querySelector('.about-arrow');
    if (aboutArrow) {
        aboutArrow.addEventListener('click', () => {
            document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Read More Button
    const readMoreBtn = document.querySelector('.read-more-btn');
    if (readMoreBtn) {
        readMoreBtn.addEventListener('click', () => {
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Service Buttons
    document.querySelectorAll('.service-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceName = this.closest('.service-card').querySelector('h3').textContent;
            const contactSection = document.querySelector('#contact');
            const serviceSelect = document.querySelector('.contact-form select');
            
            contactSection?.scrollIntoView({ behavior: 'smooth' });
            
            setTimeout(() => {
                if (serviceSelect) {
                    const options = serviceSelect.options;
                    for (let i = 0; i < options.length; i++) {
                        if (options[i].text === serviceName) {
                            serviceSelect.selectedIndex = i;
                            break;
                        }
                    }
                }
            }, 500);
        });
    });

    // Blog Read Links
    document.querySelectorAll('.blog-info > a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const title = this.closest('.blog-card').querySelector('h3').textContent;
            showNotification(`📖 Abrindo: ${title}`, 'info');
        });
    });

    // View All Blog Button
    const viewAllBtn = document.querySelector('.view-all-btn');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', () => {
            showNotification('📚 Mais posts em breve!', 'info');
        });
    }

    // Floating Home Button
    const floatingHome = document.querySelector('.floating-home-btn');
    if (floatingHome) {
        floatingHome.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Menu Button
    const menuBtn = document.querySelector('.menu-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            showNotification('📱 Menu em desenvolvimento!', 'info');
        });
    }

    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    showNotification(`🔍 Pesquisando: "${query}"`, 'info');
                }
            }
        });
    }
}

// ============================================
// PARALLAX EFFECT ON MOUSE MOVE
// ============================================
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.weather-widget, .download-card, .editor-card');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    cards.forEach((card, index) => {
        const speed = (index + 1) * 5;
        const x = mouseX * speed;
        const y = mouseY * speed;
        card.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ============================================
// TYPING EFFECT
// ============================================
const tagline = document.querySelector('.tagline');
if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 35);
        }
    }
    
    // Start after page load
    setTimeout(typeWriter, 500);
}

console.log('🧠 Dra. Marina Oliveira - Psicóloga');
console.log('✨ Carregado com sucesso!');
