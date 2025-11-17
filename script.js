
document.addEventListener('DOMContentLoaded', function() { 
    let menu = document.querySelector("header .headerr ul"); 
    let authMenu = document.querySelector("header .headerr .header1");
    let menuToggle = document.querySelector(".menu-toggle");
        menuToggle.addEventListener("click", function(e) {
            e.preventDefault(); 
            menu.classList.toggle("show-menu"); 
});
    window.addEventListener('resize', function() {
        if (window.innerWidth > 480 && menu && menu.classList.contains('show-menu')) {
            menu.classList.remove('show-menu'); // скрыть меню
            if (authMenu) {
                authMenu.style.display = 'none'; 
            }
        }
    });
});






document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector("header .headerr ul");
    const menuToggle = document.querySelector(".menu-toggle");

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", function (e) {
            e.preventDefault();
            menu.classList.toggle("show-menu");
        });
    }

    window.addEventListener('resize', function () {
        if (window.innerWidth > 480) {
            if (menu && menu.classList.contains('show-menu')) {
                menu.classList.remove('show-menu');
            }
        }
    });
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    const totalSlides = slides.length;

    // Функция обновления слайда
    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    // Навигация по точкам
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
        });
    });

    // Кнопка "Назад"
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    // Кнопка "Вперед"
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    });

});


document.addEventListener('DOMContentLoaded', function () {
    console.log("Страница загружена");
    const menu = document.querySelector("header .headerr ul");
    const menuToggle = document.querySelector(".menu-toggle");

    if (menuToggle) {
        menuToggle.addEventListener("click", function (e) {
            e.preventDefault();
            if (menu) {
                menu.classList.toggle("show-menu");
            }
        });
    }

    window.addEventListener('resize', function () {
        if (window.innerWidth > 480) {
            if (menu && menu.classList.contains('show-menu')) {
                menu.classList.remove('show-menu');
            }
        }
    });
    const photoModal = document.getElementById('photo-modal');
    const modalImg = document.getElementById('modal-photo-img');
    const modalTitle = document.getElementById('modal-photo-title');
    const modalDesc = document.getElementById('modal-photo-desc');
    const modalClose = document.querySelector('.modal-photo-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryItems.length > 0) {
        console.log("Найдено элементов галереи:", galleryItems.length);

        galleryItems.forEach(item => {
            item.addEventListener('click', function () {
                const imgSrc = this.getAttribute('data-img');
                const title = this.getAttribute('data-title');
                const text = this.getAttribute('data-text');

                modalImg.src = imgSrc;
                modalTitle.textContent = title;
                modalDesc.textContent = text;

                photoModal.style.display = 'flex';
            });
        });
    } else {
        console.warn("Галерея не найдена");
    }
// для закрытьия 
    if (modalClose && photoModal) {
        modalClose.addEventListener('click', function () {
            photoModal.style.display = 'none';
        });

        photoModal.addEventListener('click', function (e) {
            if (e.target === photoModal) {
                photoModal.style.display = 'none';
            }
        });
    } else {
        console.warn("Модальное окно не найдено");
    }

   
});

