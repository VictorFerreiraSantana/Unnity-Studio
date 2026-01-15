// script.js - Versão completa e funcional com preloader corrigido
class UnnityStudio {
    constructor() {
        this.initPreloader();
        this.init();
    }

    init() {
        // Delay pequeno para garantir que o DOM está pronto
        setTimeout(() => {
            this.createNobleEffect();
            this.setupHeaderScroll();
            this.setupSmoothScrolling();
            this.setupFormHandling();
            this.setupMobileMenu();
            this.setupThemeToggle();
            this.setupEquipeCarousel();
            this.setupGaleriaModerna();
            this.setupAnimations();
            this.setupEnhancedHoverEffects();
            this.showInitialContent();
            
            // Adicionar partículas após tudo estar pronto
            setTimeout(() => {
                this.initParticles();
            }, 2000);
        }, 100);
    }

    // Preloader com tempo MAIS LENTO
    initPreloader() {
        // Remover preloader após 6 segundos no máximo (mais visível)
        setTimeout(this.removePreloader, 6000);
        
        // Também remover quando a página carregar
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', this.removePreloader);
        } else {
            // Esperar um pouco mais para ser visível
            setTimeout(this.removePreloader, 3000);
        }
        
        // Garantir remoção quando tudo carregar
        window.addEventListener('load', () => {
            // Dar um delay extra para apreciar a animação
            setTimeout(this.removePreloader, 2000);
        });
    }

    // Função para remover o preloader (transição mais lenta)
    removePreloader = () => {
        const preloader = document.getElementById('preloader');
        if (preloader && preloader.parentNode) {
            preloader.style.cssText += 'transition: all 2s ease-out; opacity: 0; visibility: hidden;';
            
            // Tempo maior para a transição de saída
            setTimeout(() => {
                if (preloader.parentNode) {
                    preloader.parentNode.removeChild(preloader);
                }
            }, 2000);
        }
    }

    // Função para mostrar conteúdo inicial (hero section)
    showInitialContent() {
        // Mostrar imediatamente o conteúdo da hero section
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }
        
        // Mostrar também outros elementos que devem aparecer imediatamente
        const immediateElements = document.querySelectorAll('.header-container, .logo, nav ul');
        immediateElements.forEach(element => {
            if (element) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Função para criar partículas douradas na hero section
    initParticles() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;
        
        // Criar container para partículas
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        heroSection.appendChild(particleContainer);
        
        // Gerar partículas
        this.generateParticles(particleContainer, 30);
    }

    generateParticles(container, count) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'gold-particle';
                
                // Propriedades aleatórias
                const size = Math.random() * 4 + 1;
                const startX = Math.random() * 100;
                const duration = Math.random() * 10 + 10;
                const delay = Math.random() * 5;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${startX}%`;
                particle.style.animationDuration = `${duration}s`;
                particle.style.animationDelay = `${delay}s`;
                
                container.appendChild(particle);
                
                // Remover partícula após completar animação
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, (duration + delay) * 1000);
            }, i * 300);
        }
        
        // Continuar gerando partículas
        setInterval(() => {
            const particle = document.createElement('div');
            particle.className = 'gold-particle';
            
            const size = Math.random() * 4 + 1;
            const startX = Math.random() * 100;
            const duration = Math.random() * 10 + 10;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${startX}%`;
            particle.style.animationDuration = `${duration}s`;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, duration * 1000);
        }, 2000);
    }

    // Criar efeito NOBRE otimizado
    createNobleEffect() {
        const servicosBackground = document.querySelector('.servicos-background');
        if (!servicosBackground || servicosBackground.children.length > 0) return;

        const layers = [
            {
                className: 'nobre-bg-layer layer-1',
                styles: `
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background-image: 
                        radial-gradient(circle at 20% 40%, var(--gold-light, rgba(230, 192, 128, 0.08)) 0%, transparent 45%),
                        radial-gradient(circle at 75% 30%, var(--white-subtle, rgba(255, 255, 255, 0.05)) 0%, transparent 55%),
                        radial-gradient(circle at 50% 70%, var(--gold-light, rgba(230, 192, 128, 0.08)) 0%, transparent 50%);
                    filter: blur(70px); pointer-events: none;
                `
            },
            {
                className: 'nobre-bg-layer layer-2',
                styles: `
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background-image: 
                        linear-gradient(125deg, transparent 65%, var(--gold-mid, rgba(230, 192, 128, 0.12)) 68%, transparent 72%),
                        linear-gradient(35deg, transparent 70%, var(--white-subtle, rgba(255, 255, 255, 0.05)) 73%, transparent 77%),
                        linear-gradient(210deg, transparent 60%, var(--gold-mid, rgba(230, 192, 128, 0.12)) 63%, transparent 67%);
                    background-size: 400% 400%; filter: blur(35px); opacity: 0.9; pointer-events: none;
                `
            },
            {
                className: 'nobre-bg-layer layer-3',
                styles: `
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background-image: 
                        radial-gradient(circle at 12% 18%, var(--gold-strong, rgba(230, 192, 128, 0.25)) 0%, transparent 12%),
                        radial-gradient(circle at 35% 82%, var(--white-mid, rgba(255, 255, 255, 0.08)) 0%, transparent 10%),
                        radial-gradient(circle at 58% 38%, var(--gold-strong, rgba(230, 192, 128, 0.25)) 0%, transparent 8%),
                        radial-gradient(circle at 78% 62%, var(--white-mid, rgba(255, 255, 255, 0.08)) 0%, transparent 10%),
                        radial-gradient(circle at 92% 15%, var(--gold-strong, rgba(230, 192, 128, 0.25)) 0%, transparent 9%),
                        radial-gradient(circle at 25% 92%, var(--white-mid, rgba(255, 255, 255, 0.08)) 0%, transparent 7%);
                    filter: blur(8px); pointer-events: none;
                `
            },
            {
                className: 'nobre-bg-layer layer-4',
                styles: `
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background-image: 
                        linear-gradient(45deg, transparent 98%, var(--gold-mid, rgba(230, 192, 128, 0.12)) 99%, transparent 100%),
                        linear-gradient(135deg, transparent 98%, var(--gold-mid, rgba(230, 192, 128, 0.12)) 99%, transparent 100%);
                    background-size: 80px 80px; opacity: 0.3; pointer-events: none;
                `
            }
        ];

        layers.forEach(layerConfig => {
            const layer = document.createElement('div');
            layer.className = layerConfig.className;
            layer.style.cssText = layerConfig.styles;
            servicosBackground.appendChild(layer);
        });
    }

    // Header scroll effect otimizado
    setupHeaderScroll() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            const currentScrollY = window.scrollY;
            
            if (header) {
                // Adicionar classe scrolled quando rolar mais de 100px
                header.classList.toggle('scrolled', currentScrollY > 100);
                
                // Esconder header ao rolar para baixo, mostrar ao rolar para cima
                if (currentScrollY > lastScrollY && currentScrollY > 100) {
                    header.style.transform = 'translateY(-100%)';
                } else {
                    header.style.transform = 'translateY(0)';
                }
                
                lastScrollY = currentScrollY;
            }
            
            // Efeitos de entrada ao rolar (exceto hero)
            this.handleScrollAnimations();
        }, { passive: true });
    }

    // Animações de scroll otimizadas (sem afetar hero)
    handleScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-in:not(.appear):not(.hero-content)');
        
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = window.innerHeight - 100;
            
            if (elementTop < elementVisible) {
                element.classList.add('appear');
            }
        });
    }

    // Smooth scrolling otimizado
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Atualizar URL sem recarregar
                    history.pushState(null, null, targetId);
                }
            });
        });
    }

    // Form handling melhorado
    setupFormHandling() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Validação básica
                const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        input.style.borderColor = '#ff6b6b';
                        isValid = false;
                    } else {
                        input.style.borderColor = '';
                    }
                });
                
                if (isValid) {
                    // Simular envio
                    const submitBtn = form.querySelector('button[type="submit"]');
                    const originalText = submitBtn.textContent;
                    
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                        form.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                }
            });
        });
    }

    // Mobile menu otimizado COM OVERLAY
    setupMobileMenu() {
        const mobileMenu = document.querySelector('.mobile-menu');
        const navMenu = document.querySelector('nav ul');
        const navLinks = document.querySelectorAll('nav ul li a');
        const body = document.body;
        
        if (mobileMenu && navMenu) {
            // Criar overlay para mobile
            const overlay = document.createElement('div');
            overlay.className = 'mobile-overlay';
            document.body.appendChild(overlay);
            
            mobileMenu.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                overlay.classList.toggle('active');
                mobileMenu.innerHTML = navMenu.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
                
                // Bloquear scroll quando menu está aberto
                if (navMenu.classList.contains('active')) {
                    body.style.overflow = 'hidden';
                } else {
                    body.style.overflow = '';
                }
            });
            
            // Fechar menu ao clicar em links
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    overlay.classList.remove('active');
                    mobileMenu.innerHTML = '<i class="fas fa-bars"></i>';
                    body.style.overflow = '';
                });
            });
            
            // Fechar menu ao clicar no overlay
            overlay.addEventListener('click', () => {
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                mobileMenu.innerHTML = '<i class="fas fa-bars"></i>';
                body.style.overflow = '';
            });
        }
    }

    // Theme toggle otimizado
    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        const body = document.body;
        
        if (themeToggle) {
            // Verificar tema salvo
            const savedTheme = localStorage.getItem('theme') || 'light-mode';
            body.className = savedTheme;
            this.updateThemeIcon(themeToggle, savedTheme);
            
            themeToggle.addEventListener('click', () => {
                const newTheme = body.classList.contains('dark-mode') ? 'light-mode' : 'dark-mode';
                body.className = newTheme;
                localStorage.setItem('theme', newTheme);
                this.updateThemeIcon(themeToggle, newTheme);
                
                // Disparar evento customizado para outros scripts
                window.dispatchEvent(new CustomEvent('themeChange', { detail: newTheme }));
            });
        }
    }

    updateThemeIcon(toggle, theme) {
        const icon = toggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'dark-mode' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    // Carrossel da equipe otimizado
    setupEquipeCarousel() {
        const carousel = document.querySelector('.equipe-carousel');
        if (!carousel) return;
        
        const inner = carousel.querySelector('.carousel-inner');
        const items = carousel.querySelectorAll('.carousel-item');
        const indicators = carousel.querySelectorAll('.indicador');
        const prevBtn = document.getElementById('prev-equipe');
        const nextBtn = document.getElementById('next-equipe');
        
        if (!inner || !items.length) return;
        
        let currentIndex = 0;
        const totalItems = items.length;
        
        // Função para atualizar o carrossel
        const updateCarousel = () => {
            inner.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            // Atualizar indicadores
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('ativo', index === currentIndex);
            });
        };
        
        // Navegação
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % totalItems;
                updateCarousel();
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + totalItems) % totalItems;
                updateCarousel();
            });
        }
        
        // Indicadores
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
            });
        });
        
        // Auto play
        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalItems;
            updateCarousel();
        }, 8000);
    }

    // Galeria moderna REESTRUTURADA
    setupGaleriaModerna() {
        const galeriaWrapper = document.querySelector('.galeria-wrapper');
        if (!galeriaWrapper) return;
        
        const mainImage = galeriaWrapper.querySelector('.galeria-main-image img');
        const mainCaptionTitle = galeriaWrapper.querySelector('.galeria-caption h4');
        const mainCaptionText = galeriaWrapper.querySelector('.galeria-caption p');
        const thumbnails = galeriaWrapper.querySelectorAll('.thumbnail');
        const prevBtn = galeriaWrapper.querySelector('.prev-thumb');
        const nextBtn = galeriaWrapper.querySelector('.next-thumb');
        const currentCounter = galeriaWrapper.querySelector('.current');
        const totalCounter = galeriaWrapper.querySelector('.total');
        
        // Dados das imagens com títulos e descrições
        const galleryData = [
            {
                src: "https://i.pinimg.com/474x/41/57/6e/41576e745442d539dbbba5773640764a.jpg",
                title: "Corte Moderno",
                description: "Estilo contemporâneo"
            },
            {
                src: "https://cabeloafro.com.br/wp-content/uploads/2020/01/Cabelo-masculino-1-5047930-1975280.jpg",
                title: "Barba Modelada",
                description: "Acabamento perfeito"
            },
            {
                src: "https://tachique.com.br/wp-content/uploads/2024/12/cortes-de-cabelo-masculino-liso21.jpg",
                title: "Corte Clássico",
                description: "Tradicional e elegante"
            },
            {
                src: "https://i.pinimg.com/236x/9b/26/15/9b2615973794d1077276f02b17492d91.jpg",
                title: "Ambiente Premium",
                description: "Espaço acolhedor"
            },
            {
                src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1",
                title: "Detalhe Especial",
                description: "Precisão nos acabamentos"
            },
            {
                src: "https://images.unsplash.com/photo-1599351495321-17b7a1c706d5",
                title: "Barba Completa",
                description: "Estilo e conforto"
            }
        ];
        
        let currentIndex = 0;
        totalCounter.textContent = galleryData.length;
        
        // Função para atualizar a imagem principal
        function updateMainImage(index) {
            if (index >= 0 && index < galleryData.length) {
                currentIndex = index;
                const imageData = galleryData[index];
                
                // Fade out
                mainImage.style.opacity = '0';
                
                setTimeout(() => {
                    mainImage.src = imageData.src;
                    mainCaptionTitle.textContent = imageData.title;
                    mainCaptionText.textContent = imageData.description;
                    currentCounter.textContent = index + 1;
                    
                    // Fade in
                    mainImage.style.opacity = '1';
                    
                    // Atualizar thumbnails ativos
                    thumbnails.forEach((thumb, i) => {
                        thumb.classList.toggle('active', i === index);
                    });
                }, 150);
            }
        }
        
        // Event listeners para thumbnails
        thumbnails.forEach((thumbnail, index) => {
            thumbnail.addEventListener('click', () => {
                updateMainImage(index);
            });
        });
        
        // Navegação por botões
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                const newIndex = currentIndex > 0 ? currentIndex - 1 : galleryData.length - 1;
                updateMainImage(newIndex);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const newIndex = currentIndex < galleryData.length - 1 ? currentIndex + 1 : 0;
                updateMainImage(newIndex);
            });
        }
        
        // Navegação por teclado
        galeriaWrapper.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                const newIndex = currentIndex > 0 ? currentIndex - 1 : galleryData.length - 1;
                updateMainImage(newIndex);
            } else if (e.key === 'ArrowRight') {
                const newIndex = currentIndex < galleryData.length - 1 ? currentIndex + 1 : 0;
                updateMainImage(newIndex);
            }
        });
        
        // Auto play
        setInterval(() => {
            const newIndex = currentIndex < galleryData.length - 1 ? currentIndex + 1 : 0;
            updateMainImage(newIndex);
        }, 6000);
        
        // Inicializar primeira imagem
        updateMainImage(0);
    }

    // Animações extras para elementos específicos
    setupAnimations() {
        // Animação especial para cards de serviço
        const serviceCards = document.querySelectorAll('.servico-card');
        serviceCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
        });
        
        // Animação para botões
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.05)';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // Efeitos de hover mais sofisticados
    setupEnhancedHoverEffects() {
        // Efeito glow para elementos importantes
        const importantElements = document.querySelectorAll('.logo, .cargo, .preco');
        importantElements.forEach(el => {
            el.addEventListener('mouseenter', function() {
                this.style.filter = 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.5))';
            });
            
            el.addEventListener('mouseleave', function() {
                this.style.filter = '';
            });
        });
    }
}

// Inicializar imediatamente
document.addEventListener('DOMContentLoaded', () => {
    window.UnnityStudio = new UnnityStudio();
});
