// JavaScript for general interactivity on the EtopYa Tattoo website

// ===== HAMBURGER MENU =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const navLinks = nav.querySelectorAll('a');

    // Hamburger menüyü aç/kapat
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Menü öğesine tıklandığında menüyü kapat
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Sayfanın başka yerine tıklandığında menüyü kapat
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = nav.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnHamburger && nav.classList.contains('active')) {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        }
    });
});

// Function to open the reservation modal
function openReservationModal() {
    const modal = document.getElementById('reservationModal');
    modal.style.display = 'block';
}

// Function to close the reservation modal
function closeReservationModal() {
    const modal = document.getElementById('reservationModal');
    modal.style.display = 'none';
}

// Aliases for legacy inline handlers (keeps backward compatibility)
window.openModal = openReservationModal;
window.closeModal = closeReservationModal;

// Event listener for the reservation button
document.addEventListener('DOMContentLoaded', function() {
    const reservationButton = document.getElementById('reservationButton');
    reservationButton.addEventListener('click', openReservationModal);

    const closeModalButton = document.getElementById('closeModal');
    closeModalButton.addEventListener('click', closeReservationModal);
});

// Lazy loading images
document.querySelectorAll('img[data-src]').forEach(img => {
    img.src = img.getAttribute('data-src');
    img.onload = () => img.removeAttribute('data-src');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ===== SLIDER FUNCTIONALITY =====
const sliderModule = (() => {
    let currentSlide = 0;
    let slides = [];
    let dots = [];
    let autoPlayInterval = null;
    const AUTO_PLAY_DELAY = 5000; // 5 saniye

    const init = () => {
        slides = document.querySelectorAll('.slide');
        dots = document.querySelectorAll('.dot');

        if (slides.length === 0) return;

        // İlk slide'ı aktif yap
        showSlide(0);

        // Event listeners ekle
        document.querySelector('.slider-btn.prev').addEventListener('click', prevSlide);
        document.querySelector('.slider-btn.next').addEventListener('click', nextSlide);

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const slideIndex = parseInt(e.target.getAttribute('data-slide'));
                showSlide(slideIndex);
                resetAutoPlay();
            });
        });

        // Ok tuşları için event listener
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                resetAutoPlay();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                resetAutoPlay();
            }
        });

        // Auto-play başlat
        startAutoPlay();

        // Mouse over'da auto-play durdur, mouse leave'de yeniden başlat
        const slider = document.querySelector('.slider');
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    };

    const showSlide = (n) => {
        if (slides.length === 0) return;

        // Slide sayısını normalize et
        currentSlide = (n + slides.length) % slides.length;

        // Tüm slide'ları deaktif yap
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Aktif slide'ı ve dot'ı ayarla
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    const startAutoPlay = () => {
        if (autoPlayInterval) return;
        autoPlayInterval = setInterval(nextSlide, AUTO_PLAY_DELAY);
    };

    const stopAutoPlay = () => {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    };

    const resetAutoPlay = () => {
        stopAutoPlay();
        startAutoPlay();
    };

    return { init };
})();

// Slider'ı başlat
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sliderModule.init);
} else {
    sliderModule.init();
}