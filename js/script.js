// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Улучшенные плавные переходы между страницами
document.addEventListener('DOMContentLoaded', () => {
    const pageTransition = document.querySelector('.page-transition');
    
    // Функция для плавного появления страницы
    const fadeInPage = () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.6s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
            if (pageTransition) {
                pageTransition.style.transform = 'translateY(-100%)';
                setTimeout(() => {
                    pageTransition.style.display = 'none';
                }, 800);
            }
        }, 100);
    };
    
    // Функция для перехода на другую страницу
    const navigateToPage = (url) => {
        if (pageTransition) {
            pageTransition.style.display = 'block';
            pageTransition.style.transform = 'translateY(0)';
            
            setTimeout(() => {
                window.location.href = url;
            }, 600);
        } else {
            window.location.href = url;
        }
    };
    
    // Инициализация страницы
    fadeInPage();
    
    // Добавляем обработчики для всех внутренних ссылок
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        
        // Исключаем внешние ссылки, якоря и специальные ссылки
        if (href && 
            !href.startsWith('http') && 
            !href.startsWith('#') && 
            !href.startsWith('mailto:') && 
            !href.startsWith('tel:') &&
            (href.endsWith('.html') || href === 'about' || href.includes('quests/')) &&
            !link.classList.contains('no-transition')) {
            
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Добавляем класс active к текущей ссылке
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                navigateToPage(href);
            });
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Добавляем активный класс к текущей странице в навигации
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Intersection Observer для анимаций при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами для анимации
    document.querySelectorAll('.quest-card, .info-box, .section-title, .feature-card, .structure-item').forEach(el => {
        observer.observe(el);
    });
    
    // Эффект параллакса для героя
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
});
// Аккордеон для материалов учителя
document.addEventListener('DOMContentLoaded', () => {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    if (accordionItems.length > 0) {
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            const content = item.querySelector('.accordion-content');
            const toggle = item.querySelector('.accordion-toggle');
            
            if (header && content) {
                header.addEventListener('click', () => {
                    const isOpen = item.classList.contains('open');
                    
                    // Закрываем все элементы
                    accordionItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('open');
                            const otherContent = otherItem.querySelector('.accordion-content');
                            if (otherContent) {
                                otherContent.style.maxHeight = null;
                            }
                        }
                    });
                    
                    // Открываем/закрываем текущий элемент
                    if (!isOpen) {
                        item.classList.add('open');
                        content.style.maxHeight = content.scrollHeight + 'px';
                        
                        // Анимация иконки
                        if (toggle) {
                            toggle.style.transform = 'rotate(180deg)';
                        }
                    } else {
                        item.classList.remove('open');
                        content.style.maxHeight = null;
                        
                        // Анимация иконки
                        if (toggle) {
                            toggle.style.transform = 'rotate(0deg)';
                        }
                    }
                });
                
                // Автоматически открываем первый элемент
                if (item.classList.contains('open')) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            }
        });
    }
});