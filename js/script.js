    /*sarina main page*/
    "use strict";

        document.addEventListener("DOMContentLoaded", function () {

            // 1.main slider: 6 بنر

            const heroSwiper = new Swiper(".hero-swiper", {
                loop: true,

                slidesPerView: 1,

                speed: 700,

                autoplay: {
                    delay: 5500,
                    disableOnInteraction: false
                },

                pagination: {
                    el: ".hero-pagination",
                    clickable: true
                },

                navigation: {
                    nextEl: ".hero-next",
                    prevEl: ".hero-prev"
                }
            });

            // 2. product slider خوش قیمت

            const dealsSwiper = new Swiper(".deals-swiper", {
                loop: true,

                speed: 600,

                slidesPerView: 2,
                spaceBetween: 12,

                navigation: {
                    nextEl: ".deals-next",
                    prevEl: ".deals-prev"
                },

                breakpoints: {
                    480: {
                        slidesPerView: 2,
                        spaceBetween: 14
                    },

                    640: {
                        slidesPerView: 3,
                        spaceBetween: 16
                    },

                    900: {
                        slidesPerView: 4,
                        spaceBetween: 18
                    },

                    1200: {
                        slidesPerView: 5,
                        spaceBetween: 20
                    }
                }
            });

            // 3. category slider

            const categorySwiper = new Swiper(".category-swiper", {
                loop: true,

                speed: 600,

                slidesPerView: 3,
                spaceBetween: 12,

                navigation: {
                    nextEl: ".category-next",
                    prevEl: ".category-prev"
                },

                breakpoints: {
                    480: {
                        slidesPerView: 4,
                        spaceBetween: 16
                    },

                    768: {
                        slidesPerView: 5,
                        spaceBetween: 20
                    },

                    1024: {
                        slidesPerView: 7,
                        spaceBetween: 24
                    }
                }
            });

            // 4.accessories

            const accessorySwiper = new Swiper(".accessory-swiper", {
                loop: true,

                speed: 600,

                slidesPerView: 2,
                spaceBetween: 12,

                navigation: {
                    nextEl: ".accessory-next",
                    prevEl: ".accessory-prev"
                },

                breakpoints: {
                    480: {
                        slidesPerView: 2,
                        spaceBetween: 14
                    },

                    640: {
                        slidesPerView: 3,
                        spaceBetween: 16
                    },

                    900: {
                        slidesPerView: 4,
                        spaceBetween: 18
                    },

                    1200: {
                        slidesPerView: 5,
                        spaceBetween: 20
                    }
                }
            });

            // 5. حرکت پیوسته برندها

            const brandsSwiper = new Swiper(".brands-swiper", {
                loop: true,

                slidesPerView: "auto",

                spaceBetween: 8,

                speed: 5000,

                allowTouchMove: true,

                autoplay: {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false
                },

                freeMode: {
                    enabled: true,
                    momentum: false
                }
            });
            // 6. favorite botton

            const favoriteButtons = document.querySelectorAll(".favorite-btn");

            favoriteButtons.forEach(function (button) {

                button.addEventListener("click", function () {

                    button.classList.toggle("active");
                });
            });

        });
        new Swiper(".brands-swiper", {
            slidesPerView: 6,
            spaceBetween: 0,
            loop: true,
            speed: 4000,
            autoplay: {
                delay: 0,
                disableOnInteraction: false
            },
            allowTouchMove: true
        });
/*sarina main page end */
