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

// اسم گزینه‌هایی که تیک خوردن
function picked(selector) {
    return [...document.querySelectorAll(selector + " input:checked")].map(input =>
        input.parentElement.querySelector(".brandfa1").textContent.trim()
    );
}

// آیا کالا با گزینه‌های انتخابی جوره؟
function matches(value, list) {
    return list.length === 0 || value.split("|").some(v => list.includes(v));
}

function filterProducts() {
    const min = Number(minRange.value);
    const max = Number(maxRange.value);
    const brands = picked(".branditem1");
    const colors = picked(".coleritem1");
    const categories = picked(".bcategoryitem1");
    const ship = document.querySelectorAll(".ersal-option1 input");

    products.forEach((product) => {
        const price = Number(product.querySelector(".gheymat").textContent.replace("تومان", "").trim());
        const brand = product.querySelector(".brand").textContent.trim();
        const stock = product.querySelector(".mojodi");

        let show = price >= min && price <= max
            && matches(brand, brands)
            && matches(product.dataset.color, colors)
            && matches(product.dataset.category, categories);

        if (ship[0].checked && product.dataset.ship !== "fast") show = false;
        if (ship[1].checked && product.dataset.ship !== "seller") show = false;
        if (stockSwitch.checked && (!stock || stock.textContent.includes("ناموجود"))) show = false;
        if (discountSwitch.checked && !product.querySelector(".adad")) show = false;

        product.style.display = show ? "" : "none";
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

// ضبدر و دکمه‌های پایین کادرها
const sortStart = sortTitle.innerHTML;
const shippingStart = shippingTitle.innerHTML;
const filterBar = document.querySelector(".filterha1");
const emptyText = document.createElement("p");
emptyText.textContent = "کالایی با این فیلتر پیدا نشد";
emptyText.style.cssText = "display:none; text-align:center; padding:60px 0; color:#777;";
document.querySelector(".mahsolat").before(emptyText);

function uncheck(box) {
    box.querySelectorAll("input:checked").forEach(input => input.checked = false);
}

const filters = [
    { box: brandMenu, title: brandTitle, panel: ".brandbox1" },
    { box: colorMenu, title: colorTitle, panel: ".colerbox1" },
    { box: categoryMenu, title: categoryTitle, panel: ".categorybox1" },
    { box: shippingMenu, title: shippingTitle, panel: ".ersallist1" },
    {
        box: document.querySelector(".price-filter"), title: priceButton, panel: ".price-dropdown",
        active: () => minRange.value !== minRange.min || maxRange.value !== maxRange.max,
        reset: () => {
            minRange.value = minRange.min;
            maxRange.value = maxRange.max;
            updatePrice();
        }
    }
];

document.querySelectorAll(".available").forEach(box => filters.push({ box: box, title: box }));

filters.forEach(f => {
    f.active = f.active || (() => f.box.querySelector("input:checked") !== null);
    f.reset = f.reset || (() => uncheck(f.box));
});

// دکمه‌ی مشاهده و پاک کردن
filters.filter(f => f.panel).forEach(f => {
    const footer = document.createElement("div");
    footer.className = "filter-footer";
    footer.innerHTML = `<button type="button" class="show-btn"></button>
                        <button type="button" class="reset-btn">پاک کردن فیلترها</button>`;
    f.box.querySelector(f.panel).appendChild(footer);
    f.footer = footer;

    footer.querySelector(".show-btn").onclick = (e) => {
        e.stopPropagation();
        f.box.classList.remove("active");
        priceDropdown.classList.remove("active");
    };

    footer.querySelector(".reset-btn").onclick = (e) => {
        e.stopPropagation();
        filters.forEach(item => item.reset());
        refresh();
    };
});

function showX(title, active, reset) {
    let x = title.querySelector(".clear-x");
    if (!active) {
        if (x) x.remove();
        return;
    }
    if (x) return;

    x = document.createElement("span");
    x.className = "clear-x";
    x.textContent = "×";
    x.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        reset();
        refresh();
    };
    title.appendChild(x);
}

function refresh() {
    // عنوان روش ارسال
    const chosen = shippingMenu.querySelector("input:checked");
    shippingTitle.innerHTML = chosen
        ? `<i class="fa-solid fa-chevron-down"></i> روش های ارسال: ${chosen.parentElement.querySelector("span").firstChild.textContent.trim()}`
        : shippingStart;

    filterProducts();

    const count = [...products].filter(p => p.style.display !== "none").length;
    emptyText.style.display = count === 0 ? "block" : "none";

    filters.forEach(f => {
        const active = f.active();
        showX(f.title, active, f.reset);
        if (f.footer) {
            f.footer.style.display = active ? "flex" : "none";
            f.footer.querySelector(".show-btn").textContent =
                `مشاهده ${count.toLocaleString("fa-IR")} محصول`;
        }
    });
}

filterBar.addEventListener("change", refresh);
filterBar.addEventListener("input", refresh);

// مرتب سازی (منتخب)
function sortProducts(name) {
    const price = p => Number(p.querySelector(".gheymat").textContent.replace("تومان", "").trim());
    const off = p => {
        const old = p.querySelector(".old-price");
        return old ? 1 - price(p) / Number(old.textContent) : 0;
    };

    // هر کدوم عدد بزرگ‌تر بده، جلوتر میاد
    const scores = {
        "پربازدیدترین": p => Number(p.dataset.views),
        "جدیدترین": p => Number(p.dataset.date),
        "پرفروش ترین": p => Number(p.dataset.sales),
        "قیمت از کم به زیاد": p => -price(p),
        "قیمت از زیاد به کم": p => price(p),
        "بیشترین تخفیف": off,
        "سریع ترین ارسال": p => p.dataset.ship === "fast" ? 1 : 0,
        "پیشنهاد خریداران": p => Number(p.dataset.rating)
    };

    const list = [...products];
    if (scores[name]) list.sort((a, b) => scores[name](b) - scores[name](a));
    list.forEach((p, i) => p.style.order = i);
}

function chooseSort(option) {
    option.previousElementSibling.checked = true;
    sortTitle.innerHTML = `<i class="fa-solid fa-chevron-down"></i> ${option.textContent.trim()}`;
    sortProducts(option.textContent.trim());
    sortMenu.classList.remove("active");
    showX(sortTitle, true, () => {
        uncheck(sortMenu);
        sortTitle.innerHTML = sortStart;
        sortProducts("");
    });
}

sortOptions.forEach(option => option.addEventListener("click", () => chooseSort(option)));
sortRadios.forEach(radio => radio.addEventListener("change", () => chooseSort(radio.nextElementSibling)));

refresh();

