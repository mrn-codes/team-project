// باز و بسته کردن توضیحات صفحه

const descriptionContent = document.getElementById("descriptionContent");
const toggleDescription = document.getElementById("toggleDescription");

toggleDescription.addEventListener("click", () => {

    descriptionContent.classList.toggle("expanded");

    if (descriptionContent.classList.contains("expanded")) {
        toggleDescription.innerHTML = `مشاهده کمتر <i class="fa-solid fa-chevron-up"></i>`;
    } else {
        toggleDescription.innerHTML = `مشاهده بیشتر <i class="fa-solid fa-chevron-down"></i>`;
    }

});

const products = document.querySelectorAll(".boxmahsol");

const minRange = document.getElementById("minRange");
const maxRange = document.getElementById("maxRange");

const minValue = document.getElementById("minValue");
const maxValue = document.getElementById("maxValue");

const priceButton = document.getElementById("priceButton");
const priceDropdown = document.getElementById("priceDropdown");

// نمایش عددهای محدوده قیمت

function updatePrice() {

    let min = Number(minRange.value);
    let max = Number(maxRange.value);

    minValue.textContent = min.toLocaleString("fa-IR");
    maxValue.textContent = max.toLocaleString("fa-IR");

}

// انتخاب محصولات

const sortMenu = document.querySelector(".sort1");
const brandMenu = document.querySelector(".brand1");
const colorMenu = document.querySelector(".coler");
const categoryMenu = document.querySelector(".category1");
const shippingMenu = document.querySelector(".ersal1");

const sortTitle = document.querySelector(".sorttitle1");
const brandTitle = document.querySelector(".brandtitle1");
const colorTitle = document.querySelector(".colertitle1");
const categoryTitle = document.querySelector(".categorytitle1");
const shippingTitle = document.querySelector(".ersaltitle1");

// باز و بسته کردن منوها

function toggleMenu(menu) {

    menu.classList.toggle("active");

}

sortTitle.addEventListener("click", () => {
    toggleMenu(sortMenu);
});

brandTitle.addEventListener("click", () => {
    toggleMenu(brandMenu);
});

colorTitle.addEventListener("click", () => {
    toggleMenu(colorMenu);
});

categoryTitle.addEventListener("click", () => {
    toggleMenu(categoryMenu);
});

shippingTitle.addEventListener("click", () => {
    toggleMenu(shippingMenu);
});

priceButton.addEventListener("click", () => {
    priceDropdown.classList.toggle("active");
});

// بستن منو با کلیک بیرون

document.addEventListener("click", (e) => {

    if (!sortMenu.contains(e.target)) {
        sortMenu.classList.remove("active");
    }

    if (!brandMenu.contains(e.target)) {
        brandMenu.classList.remove("active");
    }

    if (!colorMenu.contains(e.target)) {
        colorMenu.classList.remove("active");
    }

    if (!categoryMenu.contains(e.target)) {
        categoryMenu.classList.remove("active");
    }

    if (!shippingMenu.contains(e.target)) {
        shippingMenu.classList.remove("active");
    }

    if (
        !priceDropdown.contains(e.target) &&
        !priceButton.contains(e.target)
    ) {
        priceDropdown.classList.remove("active");
    }

});

// انتخاب نحوه نمایش محصولات

const sortRadios = document.querySelectorAll(".sort-radio1");
const sortOptions = document.querySelectorAll(".sort-option1");

sortRadios.forEach((radio) => {
    radio.name = "sortOption";
});

sortOptions.forEach((option) => {

    option.addEventListener("click", () => {

        let radio = option.previousElementSibling;

        radio.checked = true;

        sortTitle.innerHTML = `
            <i class="fa-solid fa-chevron-down"></i>
            ${option.textContent.trim()}
        `;

        sortMenu.classList.remove("active");

    });

});

// جستجوی برند

const brandSearch = document.querySelector(".brand1 .search1 input");
const brandItems = document.querySelectorAll(".branditem1");

brandSearch.addEventListener("input", () => {

    let searchText = brandSearch.value.trim();

    brandItems.forEach((item) => {

        let brandName = item.querySelector(".brandfa1").textContent;

        if (brandName.includes(searchText)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }

    });

});

// جستجوی رنگ

const colorSearch = document.querySelector(".coler .search1 input");
const colorItems = document.querySelectorAll(".coleritem1");

colorSearch.addEventListener("input", () => {

    let searchText = colorSearch.value.trim();

    colorItems.forEach((item) => {

        let colorName = item.querySelector(".brandfa1").textContent;

        if (colorName.includes(searchText)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }

    });

});

// جستجوی دسته بندی

const categorySearch = document.querySelector(".category1 .search1 input");
const categoryItems = document.querySelectorAll(".bcategoryitem1");

categorySearch.addEventListener("input", () => {

    let searchText = categorySearch.value.trim();

    categoryItems.forEach((item) => {

        let categoryName = item.querySelector(".brandfa1").textContent;

        if (categoryName.includes(searchText)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }

    });

});

// انتخاب روش ارسال

const shippingRadios = document.querySelectorAll(
    ".ersal-option1 input"
);

shippingRadios.forEach((radio) => {

    radio.addEventListener("change", () => {

    });

});

// انتخاب رنگ

const colorCheckboxes = document.querySelectorAll(
    ".coleritem1 input"
);

colorCheckboxes.forEach((checkbox) => {

    checkbox.addEventListener("change", () => {

    });

});

// فیلتر برند

const brandCheckboxes = document.querySelectorAll(
    ".branditem1 input"
);

// فیلتر موجودی و تخفیف

const availableSwitches = document.querySelectorAll(
    ".available input"
);

const stockSwitch = availableSwitches[0];
const discountSwitch = availableSwitches[1];

// فیلتر محصولات

function filterProducts() {

    let min = Number(minRange.value);
    let max = Number(maxRange.value);

    let selectedBrands = [];

    brandCheckboxes.forEach((checkbox) => {

        if (checkbox.checked) {

            let brandName = checkbox.nextElementSibling
                .querySelector(".brandfa1").textContent.trim();

            selectedBrands.push(brandName);

        }

    });

    products.forEach((product) => {

        let showProduct = true;

        let priceElement = product.querySelector(".gheymat");

        let price = Number(
            priceElement.textContent
                .replace("تومان", "")
                .trim()
        );

        if (price < min || price > max) {
            showProduct = false;
        }

        let productBrand = product.querySelector(".brand").textContent.trim();

        if (
            selectedBrands.length > 0 &&
            !selectedBrands.includes(productBrand)
        ) {
            showProduct = false;
        }

        if (stockSwitch.checked) {

            let stock = product.querySelector(".mojodi");

            if (!stock || stock.textContent.includes("ناموجود")) {
                showProduct = false;
            }

        }

        if (discountSwitch.checked) {

            let discount = product.querySelector(".adad");

            if (!discount) {
                showProduct = false;
            }

        }

        if (showProduct) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }

    });

}

// اعمال فیلتر قیمت

minRange.addEventListener("input", () => {

    updatePrice();
    filterProducts();

});

maxRange.addEventListener("input", () => {

    updatePrice();
    filterProducts();

});

// اعمال فیلتر برند

brandCheckboxes.forEach((checkbox) => {

    checkbox.addEventListener("change", filterProducts);

});

// اعمال فیلتر موجودی و تخفیف

stockSwitch.addEventListener("change", filterProducts);

discountSwitch.addEventListener("change", filterProducts);

// اجرای اولیه

updatePrice();
filterProducts();


// تغییر عکس اصلی با کلیک روی عکس کوچک

const smallImages = document.querySelectorAll(
    ".boxmahsol .small-images img"
);

smallImages.forEach((smallImage) => {

    smallImage.addEventListener("click", (e) => {

        e.preventDefault();

        // پیدا کردن کارت محصول مربوط به عکس کوچک
        const product = smallImage.closest(".boxmahsol");

        // پیدا کردن اسلایدر عکس اصلی همان محصول
        const mainSwiper = product.querySelector(".mySwiper");

        // گرفتن اسلاید فعال
        const swiper = mainSwiper.swiper;

        const activeSlide = swiper.slides[swiper.activeIndex];

        // پیدا کردن عکس داخل اسلاید فعال
        const mainImage = activeSlide.querySelector("img");

        // جایگزین کردن عکس اصلی با عکس کوچک
        mainImage.src = smallImage.src;

    });

});
// قلب پر رنگ شه
const hearts = document.querySelectorAll(".favorite");

hearts.forEach((heart) => {
    heart.onclick = () => {
        const icon = heart.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");
    };
});

// ضبدر
function addX(box) {if (box.querySelector(".clear-x")) return;

    const x = document.createElement("span");
    x.className = "clear-x";
    x.textContent = "×";
    x.onclick = (e) => {
        e.preventDefault();
        location.reload(); // صفحه از اول باز میشه
    };
    box.appendChild(x);
}

document.querySelector(".filterha1").addEventListener("change", (e) => {
    if (e.target.type === "text") return;

    const box = e.target.closest(".brand1, .coler, .category1, .ersal1, .price-filter, .available");
    if (!box) return;

    addX(box.querySelector(".brandtitle1, .colertitle1, .categorytitle1, .ersaltitle1, .price-button") || box);
});

sortOptions.forEach(o => o.addEventListener("click", () => addX(sortTitle)));
