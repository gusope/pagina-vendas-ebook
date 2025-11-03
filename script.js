// ===== SMOOTH SCROLL PARA LINKS INTERNOS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ===== ANIMAÇÃO DE ENTRADA DOS ELEMENTOS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação aos cards
document.querySelectorAll('.problema-card, .pilar-card, .incluido-item, .faq-item, .depoimento-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== CONTADOR DE CLIQUES NO CTA =====
let ctaClicks = 0;

document.querySelectorAll('.cta-button, .cta-button-large').forEach(button => {
    button.addEventListener('click', function() {
        ctaClicks++;
        console.log('CTA clicado:', ctaClicks, 'vezes');
        
        // Você pode enviar essa informação para um serviço de analytics
        // ga('send', 'event', 'CTA', 'click', 'Comprar E-book');
    });
});

// ===== EFEITO DE HOVER NOS CARDS =====
document.querySelectorAll('.problema-card, .pilar-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ===== VALIDAÇÃO E TRACKING DE SCROLL =====
window.addEventListener('scroll', function() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    // Ativa o header sticky com efeito de sombra
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.05)';
    }
});

// ===== FUNÇÃO PARA RASTREAR VISUALIZAÇÕES DE SEÇÃO =====
const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            if (sectionId) {
                console.log('Seção visualizada:', sectionId);
                // Você pode enviar isso para analytics
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('section[id]').forEach(section => {
    sectionObserver.observe(section);
});

// ===== INICIALIZAÇÃO =====
console.log('Página de vendas carregada com sucesso!');
