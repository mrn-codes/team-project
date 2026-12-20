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


 // Initialize page interactions after the DOM is loaded.
        document.addEventListener("DOMContentLoaded", () => {
            const productSections = document.querySelectorAll(".product-section");

            // Add a view-all link to each product section heading.
            productSections.forEach(section => {
                const heading = section.querySelector(".section-heading");
                if (!heading || heading.querySelector(".section-all-link")) return;

                const viewAllLink = document.createElement("a");
                viewAllLink.className = "section-all-link";
                viewAllLink.href = "#";
                viewAllLink.setAttribute("aria-label", "مشاهده همه محصولات");
                viewAllLink.innerHTML = 'مشاهده همه <span aria-hidden="true">›</span>';
                heading.appendChild(viewAllLink);
            });

            // Product information for original brands.
            const originalProducts = {
                "شیگلم": [
                    {name: "فرکننده مو شیگلم", price: 7499000, oldPrice: 8619540, discount: 13},
                    {name: "فرکننده مو شیگلم", price: 7499000, oldPrice: 8927381, discount: 16},
                    {name: "برس حرارتی بخاردار شیگلم", price: 16900000, oldPrice: 19425287, discount: 13},
                    {name: "فرکننده و حالت دهنده مو شیگلم", price: 7000000, oldPrice: 8235294, discount: 15},
                    {name: "فرکننده و حالت دهنده مو شیگلم", price: 9000000, oldPrice: 10465116, discount: 14},
                    {name: "پالت رژگونه شیگلم", price: 2500000, oldPrice: 2941176, discount: 15},
                    {name: "رژگونه مایع شیگلم", price: 1200000, oldPrice: 1363636, discount: 12},
                    {name: "پالت رژگونه شیگلم", price: 1500000, oldPrice: 1785714, discount: 16}
                ],

                "پوما": [
                    {name: "صندل مردانه پوما", price: 12300000, oldPrice: 17571429, discount: 30},
                    {name: "کفش راحتی زنانه پوما", price: 19390000, oldPrice: 27700000, discount: 30},
                    {name: "صندل مردانه پوما", price: 9940000, oldPrice: 14200000, discount: 30},
                    {name: "کفش باشگاه و تمرین مردانه و زنانه", price: 17999000, oldPrice: 25712857, discount: 30},
                    {name: "نیم تنه ورزشی زنانه پوما", price: 11170000, oldPrice: 15957143, discount: 30},
                    {name: "پیراهن ورزشی زنانه پوما", price: 11170000, oldPrice: 15957143, discount: 30},
                    {name: "نیم تنه ورزشی زنانه پوما", price: 11700000, oldPrice: 16714286, discount: 30},
                    {name: "صندل زنانه پوما", price: 13060000, oldPrice: 18657143, discount: 30}
                ],

                "لیوایز": [
                    {name: "شلوار جین کلاسیک لیوایز", price: 9839000, oldPrice: 12298750, discount: 20},
                    {name: "شلوار جین آبی لیوایز", price: 10161000, oldPrice: 12701250, discount: 20},
                    {name: "شلوار جین راسته مردانه لیوایز", price: 16769500, oldPrice: 19963690, discount: 16},
                    {name: "شلوار جین مردانه لیوایز", price: 23055000, oldPrice: 28115854, discount: 18},
                    {name: "هودی مشکی بچگانه لیوایز", price: 28333000, oldPrice: 34136145, discount: 17},
                    {name: "هودی قرمز پسرانه لیوایز", price: 22431000, oldPrice: 27025301, discount: 17},
                    {name: "شلوار جین اسلیم فیت لیوایز", price: 13005000, oldPrice: 15482143, discount: 16},
                    {name: "شلوار جین مردانه لیوایز", price: 16769500, oldPrice: 19963690, discount: 16}
                ],

                "ریباک": [
                    {name: "کفش ورزشی زنانه ریباک", price: 25750000, oldPrice: 30654762, discount: 16},
                    {name: "کفش اسپرت مردانه ریباک", price: 18750000, oldPrice: 22590361, discount: 17},
                    {name: "کفش پیاده‌روی ریباک", price: 31750000, oldPrice: 37352941, discount: 15},
                    {name: "کفش ورزشی مردانه ریباک", price: 26190000, oldPrice: 30811765, discount: 15},
                    {name: "کفش روزمره ریباک", price: 27000000, oldPrice: 32142857, discount: 16},
                    {name: "کفش اسپرت مشکی ریباک", price: 25850000, oldPrice: 30411765, discount: 15},
                    {name: "کفش کلاسیک ریباک", price: 31750000, oldPrice: 37352941, discount: 15},
                    {name: "کفش ورزشی ریباک", price: 17920000, oldPrice: 21590361, discount: 17}
                ],

                "نایکی": [
                    {name: "کفش روزمره زنانه نایکی", price: 12600000, oldPrice: 18000000, discount: 30},
                    {name: "کفش ورزشی زنانه نایکی", price: 18830000, oldPrice: 26900000, discount: 30},
                    {name: "کفش بسکتبال مردانه نایکی", price: 26600000, oldPrice: 38000000, discount: 30},
                    {name: "کفش روزمره مردانه نایکی", price: 34020000, oldPrice: 48600000, discount: 30},
                    {name: "کفش بسکتبال مردانه نایکی", price: 27400000, oldPrice: 39142857, discount: 30},
                    {name: "کفش باشگاه و تمرین مردانه نایکی", price: 28680000, oldPrice: 40971429, discount: 30},
                    {name: "کفش بسکتبال زنانه نایکی", price: 38025000, oldPrice: 54321429, discount: 30},
                    {name: "کفش رانینگ مردانه نایکی", price: 27250000, oldPrice: 38928571, discount: 30}
                ]
            };

            // Product information for popular jeans brands.
            const jeansProducts = {
                "امریکن ایگل": [
                    {name: "شلوار جین اسلیم فیت AEAS1B234", price: 5200000, oldPrice: 7428571, discount: 30},
                    {name: "شلوار جین راسته AEAF2B430", price: 8438000, oldPrice: 12054286, discount: 30},
                    {name: "شلوار جین بوت کات AEOB4B234", price: 11549000, oldPrice: 13587059, discount: 15},
                    {name: "شلوار جین اسلیم فیت AESK5B436", price: 11549000, oldPrice: 13587059, discount: 15},
                    {name: "شلوار جین مدل AirFlex", price: 9779000, oldPrice: 11504706, discount: 15},
                    {name: "شلوار جین مدل AEAL9B238", price: 11549000, oldPrice: 13587059, discount: 15},
                    {name: "شلوار جین بگ مردانه", price: 9899000, oldPrice: 11784524, discount: 16},
                    {name: "شلوار جین کلاسیک مردانه", price: 10500000, oldPrice: 12500000, discount: 16}
                ],

                "لیوایز": [
                    {name: "شلوار جین کلاسیک لیوایز", price: 12535000, oldPrice: 15668750, discount: 20},
                    {name: "شلوار جین آبی لیوایز", price: 12857000, oldPrice: 16071250, discount: 20},
                    {name: "شلوار جین راسته مردانه لیوایز", price: 16769500, oldPrice: 19963690, discount: 16},
                    {name: "شلوار جین مردانه لیوایز", price: 23055000, oldPrice: 28115854, discount: 18},
                    {name: "هودی مشکی بچگانه لیوایز", price: 28333000, oldPrice: 34136145, discount: 17},
                    {name: "هودی قرمز پسرانه لیوایز", price: 22431000, oldPrice: 27025301, discount: 17},
                    {name: "شلوار جین اسلیم فیت لیوایز", price: 13005000, oldPrice: 15482143, discount: 16},
                    {name: "شلوار جین مردانه لیوایز", price: 16769500, oldPrice: 19963690, discount: 16}
                ],

                "ایزی دو": [
                    {name: "شلوار جین مردانه مدل 288-07", price: 10227000, oldPrice: 14610000, discount: 30},
                    {name: "شلوار جین راسته مدل 169-04", price: 6569000, oldPrice: 9384286, discount: 30},
                    {name: "شلوار جین راسته مدل 399-13", price: 8789000, oldPrice: 10463095, discount: 16},
                    {name: "شلوار جین راسته مدل 90232", price: 6329000, oldPrice: 7625301, discount: 17},
                    {name: "شلوار جین راسته مدل 05", price: 7949000, oldPrice: 9463095, discount: 16},
                    {name: "شلوار جین نیم بگ مدل 186-04", price: 8789000, oldPrice: 10463095, discount: 16},
                    {name: "شلوار جین زنانه مدل جدید", price: 7200000, oldPrice: 8470588, discount: 15},
                    {name: "شلوار جین کلاسیک مردانه", price: 6800000, oldPrice: 8000000, discount: 15}
                ],

                "دی ال ۱۹۶۱": [
                    {name: "شلوار جین مردانه مدل Farrow", price: 18500000, oldPrice: 22023810, discount: 16},
                    {name: "شلوار جین مردانه مدل Daria", price: 19500000, oldPrice: 22941176, discount: 15},
                    {name: "شلوار جین مردانه مدل Sienna", price: 19000000, oldPrice: 22352941, discount: 15},
                    {name: "شلوار جین مردانه مدل Alex", price: 21000000, oldPrice: 25000000, discount: 16},
                    {name: "شلوار جین مردانه مدل Hunter", price: 18000000, oldPrice: 21428571, discount: 16},
                    {name: "شلوار جین مردانه مدل Cooper", price: 18500000, oldPrice: 22023810, discount: 16},
                    {name: "شلوار جین مردانه مدل Nick", price: 19500000, oldPrice: 22941176, discount: 15},
                    {name: "شلوار جین مردانه مدل Russell", price: 20500000, oldPrice: 24117647, discount: 15}
                ]
            };

            // Build a product card from the selected brand's product data.
            function createProductCard(brand, index, category) {
                let names = category === "jeans"
                    ? ["شلوار جین راسته", "شلوار جین اسلیم فیت", "شلوار جین بوت‌کات", "شلوار جین کلاسیک",
                        "شلوار جین روزمره", "شلوار جین مدل جدید", "شلوار جین کلاسیک ", "شلوار جین فیت"]
                    : ["کفش اسپرت", "کفش روزمره", "تی‌شرت لوگودار", "هودی کلاسیک",
                        "محصول پرفروش", "مدل جدید", "لباس کژوال", "محصول ویژه"];
                const selectedProducts = category === "jeans"
                    ? jeansProducts[brand]
                    : originalProducts[brand];

                if (selectedProducts) {
                    names = selectedProducts.map(product => product.name);
                }
                const selectedProduct = originalProducts[brand]?.[index];

                const basePrice = category === "jeans" ? 5200000 : 6800000;

                const price = selectedProduct
                    ? selectedProduct.price
                    : basePrice + (index * 350000);

                const oldPrice = selectedProduct
                    ? selectedProduct.oldPrice
                    : Math.round(price * 1.15);

                const discount = selectedProduct
                    ? selectedProduct.discount
                    : Math.round((1 - price / oldPrice) * 100);
                const card = document.createElement("article");
                card.className = "swiper-slide product-card";
                card.innerHTML = `
                <a class="product-image-link" href="#" aria-label="${brand} ${names[index]}">
                    <div class="product-image">
                        <img src="" alt="${brand} ${names[index]}" loading="lazy">
                        <span class="image-placeholder">IMAGE</span>
                    </div>
                </a>
                <button class="favorite-button" type="button"
                    aria-label="افزودن به علاقه‌مندی‌ها" aria-pressed="false">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.8 4.8a5.4 5.4 0 0 0-7.6 0L12 6l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.4 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"></path>
                    </svg>
                </button>
                <div class="product-info">
                    <p class="product-brand">${brand}</p>
                    <p class="product-name">${names[index]}</p>
                    <div class="product-price">
                        <span class="discount">${discount}%</span>
                        <del>${oldPrice.toLocaleString("fa-IR")} تومان</del>
                        <strong>${price.toLocaleString("fa-IR")} تومان</strong>
                    </div>
                </div>`;
                return card;
            }

            // Image paths for popular jeans brands.
            const brandImages = {
                "امریکن ایگل": [
                    "images/s4i1.jpg",
                    "images/s4i2.jpg",
                    "images/s4i3.jpg",
                    "images/s4i4.jpg",
                    "images/s4i5.jpg",
                    "images/s4i6.jpg",
                    "images/s4i7.jpg",
                    "images/s4i8.jpg"
                ],

                "لیوایز": [
                    "images/s4-2i1.jpg",
                    "images/s4-2i2.jpg",
                    "images/s4-2i3.jpg",
                    "images/s4-2i4.jpg",
                    "images/s4-2i5.jpg",
                    "images/s4-2i6.jpg",
                    "images/s4-2i7.jpg",
                    "images/s4-2i8.jpg"
                ],

                "ایزی دو": [
                    "images/s4-3i1.jpg",
                    "images/s4-3i2.jpg",
                    "images/s4-3i3.jpg",
                    "images/s4-3i4.jpg",
                    "images/s4-3i5.jpg",
                    "images/s4-3i6.jpg",
                    "images/s4-3i7.jpg",
                    "images/s4-3i8.jpg"
                ],

                "دی ال ۱۹۶۱": [
                    "images/s4-4i1.jpg",
                    "images/s4-4i2.jpg",
                    "images/s4-4i3.jpg",
                    "images/s4-4i4.jpg",
                    "images/s4-4i5.jpg",
                    "images/s4-4i6.jpg",
                    "images/s4-4i7.jpg",
                    "images/s4-4i8.jpg"
                ]

            };
            // Image paths for original brands.
            const originalBrandImages = {
                "نایکی": [
                    "images/s3i1.jpg",
                    "images/s3i2.jpg",
                    "images/s3i3.jpg",
                    "images/s3i4.jpg",
                    "images/s3i5.jpg",
                    "images/s3i6.jpg",
                    "images/s3i7.jpg",
                    "images/s3i8.jpg"
                ],

                "پوما": [
                    "images/s3-2i1.jpg",
                    "images/s3-2i2.jpg",
                    "images/s3-2i3.jpg",
                    "images/s3-2i4.jpg",
                    "images/s3-2i5.jpg",
                    "images/s3-2i6.jpg",
                    "images/s3-2i7.jpg",
                    "images/s3-2i8.jpg"
                ],

                "لیوایز": [
                    "images/s4-2i1.jpg",
                    "images/s4-2i2.jpg",
                    "images/s4-2i3.jpg",
                    "images/s4-2i4.jpg",
                    "images/s4-2i5.jpg",
                    "images/s4-2i6.jpg",
                    "images/s4-2i7.jpg",
                    "images/s4-2i8.jpg"
                ],

                "ریباک": [
                    "images/s3-3i1.jpg",
                    "images/s3-3i2.jpg",
                    "images/s3-3i3.jpg",
                    "images/s3-3i4.jpg",
                    "images/s3-3i5.jpg",
                    "images/s3-3i6.jpg",
                    "images/s3-3i7.jpg",
                    "images/s3-3i8.jpg"
                ],

                "شیگلم": [
                    "images/s3-4i1.jpg",
                    "images/s3-4i1.jpg",
                    "images/s3-4i3.jpg",
                    "images/s3-4i1.jpg",
                    "images/s3-4i5.jpg",
                    "images/s3-4i6.jpg",
                    "images/s3-4i7.jpg",
                    "images/s3-4i8.jpg"
                ]
            };

            // Replace the carousel items with the selected brand's products and images.
            function showBrandProducts(section, brand, category, swiper) {
                const wrapper = section.querySelector(".swiper-wrapper");
                const viewAllCard = wrapper.querySelector(".all-products-tile");

                wrapper.querySelectorAll(".product-card:not(.all-products-tile)")
                    .forEach(card => card.remove());

                const images = section.id === "originals"
                    ? originalBrandImages[brand] || []
                    : brandImages[brand] || [];

                const fragment = document.createDocumentFragment();

                for (let index = 0; index < 8; index++) {
                    const card = createProductCard(brand, index, category);

                    const img = card.querySelector(".product-image img");

                    if (images[index]) {
                        img.src = images[index];
                    }

                    fragment.appendChild(card);
                }

                wrapper.insertBefore(fragment, viewAllCard);

                if (swiper) {
                    swiper.update();
                    swiper.slideTo(0, 450);
                }

            }

            // Initialize each product carousel with independent navigation controls.
            productSections.forEach(section => {
                const swiperElement = section.querySelector(".product-swiper");
                const previousButton = section.querySelector(".slider-arrow--prev");
                const nextButton = section.querySelector(".slider-arrow--next");

                if (swiperElement && typeof Swiper !== "undefined") {
                    const swiper = new Swiper(swiperElement, {
                        slidesPerView: 2.2,
                        spaceBetween: 10,
                        speed: 650,
                        watchOverflow: true,
                        navigation: {
                            prevEl: previousButton,
                            nextEl: nextButton
                        },
                        breakpoints: {
                            480: {slidesPerView: 3, spaceBetween: 12},
                            700: {slidesPerView: 4, spaceBetween: 14},
                            1000: {slidesPerView: 5, spaceBetween: 16},
                            1250: {slidesPerView: 6, spaceBetween: 16},
                            1450: {slidesPerView: 6.5, spaceBetween: 16}
                        }
                    });
                    // In RTL layout, the left arrow moves to the next slides.
                    const updateArrowVisibility = () => {
                        // Hide the next arrow at the end of the carousel.
                        const reachedLastCard = swiper.isEnd;

                        nextButton.style.opacity = reachedLastCard ? "0" : "1";
                        nextButton.style.visibility = reachedLastCard ? "hidden" : "visible";
                        nextButton.style.pointerEvents = reachedLastCard ? "none" : "auto";

                        // Hide the previous arrow at the beginning of the carousel.
                        const reachedFirstCard = swiper.isBeginning;

                        previousButton.style.opacity = reachedFirstCard ? "0" : "1";
                        previousButton.style.visibility = reachedFirstCard ? "hidden" : "visible";
                        previousButton.style.pointerEvents = reachedFirstCard ? "none" : "auto";
                    };
                    // Update arrow visibility when the carousel position or layout changes.
                    swiper.on("slideChange", updateArrowVisibility);
                    swiper.on("transitionEnd", updateArrowVisibility);
                    swiper.on("reachEnd", updateArrowVisibility);
                    swiper.on("fromEdge", updateArrowVisibility);
                    swiper.on("update", updateArrowVisibility);
                    swiper.on("resize", updateArrowVisibility);

                    // Set initial arrow visibility after the first layout calculation.
                    requestAnimationFrame(updateArrowVisibility);
                    section.swiperInstance = swiper;
                } else {
                    console.warn("Swiper could not be loaded. Check the Swiper CDN connection.");
                }
            });

            // Handle brand selection and update the displayed products.
            document.querySelectorAll("#originals, #popular-jeans").forEach(section => {
                const filterGroup = section.querySelector(".section-filters");
                if (!filterGroup) return;

                const category = filterGroup.dataset.filterType;
                const initialChip = filterGroup.querySelector(".filter-chip");

                function selectBrand(chip) {
                    filterGroup.querySelectorAll(".filter-chip").forEach(item => {
                        item.classList.remove("is-active");
                        item.setAttribute("aria-pressed", "false");
                    });

                    chip.classList.add("is-active");
                    chip.setAttribute("aria-pressed", "true");

                    showBrandProducts(section, chip.textContent.trim(), category, section.swiperInstance);
                    section.classList.add("products-ready");
                }

                filterGroup.querySelectorAll(".filter-chip").forEach(chip => {
                    chip.addEventListener("click", () => selectBrand(chip));
                });

                // Load the first brand collection when the page opens.
                if (initialChip) selectBrand(initialChip);
            });

            // Handle favorite clicks for static and dynamically created product cards.
            document.addEventListener("click", event => {
                const favoriteButton = event.target.closest(".favorite-button");
                if (!favoriteButton) return;

                const isFavorite = favoriteButton.getAttribute("aria-pressed") === "true";
                favoriteButton.setAttribute("aria-pressed", String(!isFavorite));
            });


        });