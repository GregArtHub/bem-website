document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const burger = document.querySelector('.header__burger');
    const menu = document.querySelector('.header__menu');
    
    if (burger && menu) {
        burger.addEventListener('click', function() {
            menu.classList.toggle('header__menu--open');
            burger.classList.toggle('active');
            
            // Анимация бургера
            const spans = burger.querySelectorAll('span');
            if (menu.classList.contains('header__menu--open')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Закрытие меню при клике на ссылку
    const menuLinks = document.querySelectorAll('.header__link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (menu.classList.contains('header__menu--open')) {
                menu.classList.remove('header__menu--open');
                burger.classList.remove('active');
                
                const spans = burger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // Плавная прокрутка
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Анимация при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            }
        });
    }, observerOptions);
    
    // Анимация карточек
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .testimonial-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        observer.observe(element);
    });
    
    // Форма обратной связи
    const form = document.querySelector('.cta__form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const button = this.querySelector('button');
            const originalText = button.querySelector('span').textContent;
            
            // Имитация отправки
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Отправка...</span>';
            button.disabled = true;
            
            setTimeout(() => {
                button.innerHTML = `<i class="fas fa-check"></i><span>${originalText}</span>`;
                button.style.background = 'var(--accent)';
                
                // Сброс формы
                setTimeout(() => {
                    form.reset();
                    button.innerHTML = `<i class="fas fa-paper-plane"></i><span>${originalText}</span>`;
                    button.style.background = '';
                    button.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
    
    // Изменение header при скролле
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
});