const translations = {
    uz: {
        'nav-home': 'Asosiy',
        'nav-about': 'Men haqimda',
        'nav-projects': 'Loyihalar',
        'nav-resume': 'Rezyume',
        'nav-contact': 'Aloqa',
        'hero-title': 'Frontend Dasturchi & Mentor',
        'hero-desc': 'Responsive, masshtablanuvchi va foydalanuvchiga yo\'naltirilgan veb-ilovalarni yaratishda 3 yildan ortiq tajribaga ega Frontend dasturchi. Junior dasturchilarni o\'qitish va production-darajasidagi yechimlarni yetkazib berishda tajribali.',
        'btn-view-projects': 'Loyihalarni ko\'rish',
        'btn-download-resume': 'Rezyumeni yuklash',
        'btn-contact': 'Men bilan bog\'lanish',
        'skills-title': 'Ko\'nikmalar',
        'about-title': 'Men haqimda',
        'about-text-1': 'Men 3 yildan ortiq tijorat tajribasiga ega bo\'lgan frontend dasturchiman. Faoliyatim davomida men bir nechta responsive va production-darajasidagi veb-ilovalarni ishlab chiqdim. Shuningdek, boshlovchi dasturchilarga HTML, CSS va JavaScript bo\'yicha kuchli poydevor yaratishda yordam berib, ustozlik qildim.',
        'about-text-2': 'Mening rivojlanishga yondashuvim toza arxitektura, saqlanishi oson kod va samaradorlikni optimallashtirishga asoslangan. Men har bir loyihada soddalik, aniqlik va foydalanuvchi tajribasini qadrlayman.',
        'projects-title': 'Loyihalar',
        'resume-title': 'Rezyume',
        'contact-title': 'Aloqa',
        'contact-name': 'Ismingiz',
        'contact-email': 'Emailingiz',
        'contact-message': 'Xabaringiz',
        'contact-send': 'Yuborish',
        'footer-text': '© 2026 Jahongir. Barcha huquqlar himoyalangan.'
    },
    ru: {
        'nav-home': 'Главная',
        'nav-about': 'Обо мне',
        'nav-projects': 'Проекты',
        'nav-resume': 'Резюме',
        'nav-contact': 'Контакты',
        'hero-title': 'Frontend Разработчик и Ментор',
        'hero-desc': 'Frontend-разработчик с более чем 3-летним опытом создания адаптивных, масштабируемых и ориентированных на пользователя веб-приложений. Опытный наставник для начинающих разработчиков.',
        'btn-view-projects': 'Посмотреть проекты',
        'btn-download-resume': 'Скачать резюме',
        'btn-contact': 'Связаться со мной',
        'skills-title': 'Навыки',
        'about-title': 'Обо мне',
        'about-text-1': 'Я frontend-разработчик с более чем трехлетним коммерческим опытом. За свою карьеру я разработал несколько адаптивных веб-приложений уровня production. Я также наставлял начинающих разработчиков, помогая им заложить прочный фундамент в HTML, CSS и JavaScript.',
        'about-text-2': 'Мой подход к разработке сосредоточен на чистой архитектуре, поддерживаемом коде и оптимизации производительности. Я ценю простоту, ясность и пользовательский опыт в каждом проекте, над которым работаю.',
        'projects-title': 'Проекты',
        'resume-title': 'Резюме',
        'contact-title': 'Контакты',
        'contact-name': 'Ваше имя',
        'contact-email': 'Ваш Email',
        'contact-message': 'Ваше сообщение',
        'contact-send': 'Отправить',
        'footer-text': '© 2026 Джахонгир. Все права защищены.'
    },
    en: {
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-projects': 'Projects',
        'nav-resume': 'Resume',
        'nav-contact': 'Contact',
        'hero-title': 'Frontend Developer & Mentor',
        'hero-desc': 'Frontend Developer with 3+ years of experience building responsive, scalable and user-focused web applications. Experienced in mentoring junior developers and delivering production-ready solutions.',
        'btn-view-projects': 'View Projects',
        'btn-download-resume': 'Download Resume',
        'btn-contact': 'Contact Me',
        'skills-title': 'Skills',
        'about-title': 'About Me',
        'about-text-1': 'I am a frontend developer with over three years of commercial experience. Throughout my career, I have developed multiple responsive and production-level web applications. I have also mentored beginner developers, helping them build strong foundations in HTML, CSS, and JavaScript.',
        'about-text-2': 'My approach to development is centered around clean architecture, maintainable code, and performance optimization. I value simplicity, clarity, and user experience in every project I work on.',
        'projects-title': 'Projects',
        'resume-title': 'Resume',
        'contact-title': 'Contact',
        'contact-name': 'Your Name',
        'contact-email': 'Your Email',
        'contact-message': 'Your Message',
        'contact-send': 'Send Message',
        'footer-text': '© 2026 Jahongir. All rights reserved.'
    }
};

function updateLanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
    const langPicker = document.getElementById('lang-picker');
    const currentLang = localStorage.getItem('lang') || 'uz';

    if (langPicker) {
        langPicker.value = currentLang;
        langPicker.addEventListener('change', (e) => {
            updateLanguage(e.target.value);
        });
    }

    updateLanguage(currentLang);
});
