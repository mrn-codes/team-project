var swiper = new Swiper(".mySwiper", {
    slidesPerView: 6,
    slidesPerGroup: 1,
    spaceBetween: 15,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },

    speed: 600,

    breakpoints: {
        320: {
            slidesPerView: 2,
            slidesPerGroup: 1
        },
        576: {
            slidesPerView: 3,
            slidesPerGroup: 1
        },
        768: {
            slidesPerView: 4,
            slidesPerGroup: 1
        },
        1024: {
            slidesPerView: 6,
            slidesPerGroup: 1
        }
    }
});


