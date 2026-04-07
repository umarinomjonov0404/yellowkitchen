const swiper = new Swiper('.swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    autoplay: {
        delay: 1000,
        disableOnInteraction: false,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
    },

    navigation: {
        nextEl: '.btns__next',
        prevEl: '.btns__prev',
    },
});

const swiper1 = new Swiper('.swiper1', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    autoplay: {
        delay: 1000,
        disableOnInteraction: false,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        500: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        767: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        890: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
        950: {
            slidesPerView: 5,
            spaceBetween: 20,
        },
        991: {
            slidesPerView: 6,
            spaceBetween: 20,
        },
        1100: {
            slidesPerView: 7,
            spaceBetween: 20,
        },
        1200: {
            slidesPerView: 8,
            spaceBetween: 20,
        },
    },

    navigation: {
        nextEl: '.btns__next1',
        prevEl: '.btns__prev1',
    },
});

document.addEventListener('DOMContentLoaded', function () {
    const scrollUpButton = document.getElementById('scrollUp');

    if (!scrollUpButton) {
        return;
    }

    const handleScroll = () => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        const threshold = 10;
        if (scrollY > threshold) {
            scrollUpButton.classList.add('visible');
        } else {
            scrollUpButton.classList.remove('visible');
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true });
    scrollUpButton.addEventListener('click', scrollToTop);
    handleScroll();
});

const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const list = document.querySelector('.header__nav__list');
const opacity = document.querySelector('.opacity');

hamburger.onclick = () => {
    menu.classList.toggle('activeHam');
    list.classList.toggle('listAct');
    opacity.classList.toggle('opacityAct');
    document.body.style.overflow = document.body.style.overflow === 'hidden' ? 'auto' : 'hidden';
};

opacity.onclick = () => {
    menu.classList.remove('activeHam');
    list.classList.remove('listAct');
    opacity.classList.remove('opacityAct');
    document.body.style.overflow = 'auto';
};x``
