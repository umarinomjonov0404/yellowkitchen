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
