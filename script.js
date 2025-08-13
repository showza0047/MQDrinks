// Animações de scroll
document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer para animações de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.benefit-item, .btn');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Efeito parallax suave na imagem hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            const rate = scrolled * -0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });

    // Smooth scroll para links internos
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

    // Funcionalidade do botão de agendamento
    const agendamentoBtn = document.querySelector('a[href="#"]');
    if (agendamentoBtn) {
        agendamentoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Criar modal de agendamento
            const modal = document.createElement('div');
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>📅 Reservar uma Data</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <p>Escolha uma das opções abaixo para agendar seu evento:</p>
                        <div class="modal-buttons">
                            <a href="https://calendly.com/mqdrinks" target="_blank" class="btn primary">
                                📅 Calendly
                            </a>
                            <a href="https://wa.me/5515991826614?text=Olá! Gostaria de agendar um evento com a MQ DRINKS." target="_blank" class="btn secondary">
                                📞 WhatsApp
                            </a>
                            <a href="mailto:contato@mqdrinks.com?subject=Agendamento de Evento" class="btn secondary">
                                📧 E-mail
                            </a>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Fechar modal
            const closeBtn = modal.querySelector('.modal-close');
            closeBtn.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
            
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
        });
    }

    // Efeito de digitação no título
    const title = document.querySelector('.hero-overlay h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '2px solid #FFD700';
        
        let i = 0;
        const typeWriter = function() {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    title.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }

    // Contador de visualizações (simulado)
    const viewCounter = document.createElement('div');
    viewCounter.className = 'view-counter';
    viewCounter.innerHTML = `
        <span>👥 ${Math.floor(Math.random() * 500) + 100} pessoas visualizaram hoje</span>
    `;
    document.querySelector('.cta').appendChild(viewCounter);

    // Efeito de partículas douradas
    createGoldenParticles();
});

// Função para criar partículas douradas
function createGoldenParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Função para tracking de cliques (analytics simulado)
function trackClick(buttonName) {
    console.log(`Clique registrado: ${buttonName}`);
    // Aqui você pode integrar com Google Analytics ou outra ferramenta
}

// Adicionar tracking aos botões
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        const buttonText = e.target.textContent.trim();
        trackClick(buttonText);
    }
});

