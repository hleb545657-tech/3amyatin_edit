const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

function filterPortfolio(category) {
    portfolioItems.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.classList.add('is-visible');
        } else {
            item.classList.remove('is-visible');
        }
    });
}

// Инициализация: сразу показываем Shorts
document.addEventListener('DOMContentLoaded', () => {
    filterPortfolio('shorts');
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        filterPortfolio(btn.getAttribute('data-filter'));
    });
});

// Анимация секции при прокрутке
const portfolioSection = document.querySelector('.portfolio-section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            portfolioSection.classList.add('is-visible');
        }
    });
}, { threshold: 0.1 });

if (portfolioSection) {
    observer.observe(portfolioSection);
}
