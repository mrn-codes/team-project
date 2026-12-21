
const descriptionContent = document.getElementById("descriptionContent");
const toggleDescription = document.getElementById("toggleDescription");

toggleDescription.addEventListener("click", ()=> {

    descriptionContent.classList.toggle("expanded");

    if (descriptionContent.classList.contains("expanded")) {
        toggleDescription.innerHTML = `مشاهده کمتر <i class="fa-solid fa-chevron-up"></i>`
    } else {
        toggleDescription.innerHTML = `مشاهده بیشتر <i class="fa-solid fa-chevron-down"></i>`   
    }

});

const minRange = document.getElementById("minRange");
const maxRange = document.getElementById("maxRange");

const minValue = document.getElementById("minValue");
const maxValue = document.getElementById("maxValue");

const priceButton = document.getElementById("priceButton");
const priceDropdown = document.getElementById("priceDropdown");

const products = document.querySelectorAll(".boxmahsol");

let updatePrice = () => {
    let min = Number(minRange.value);
    let max = Number(maxRange.value);

    minValue.textContent = min.toLocaleString("fa-IR");
    maxValue.textContent = max.toLocaleString("fa-IR");
};

let filterProducts = () => {
    let min = Number(minRange.value);
    let max = Number(maxRange.value);

    products.forEach((product) => {
        let priceElement = product.querySelector(".gheymat");
        let price = Number(priceElement.textContent.replace("تومان", "").trim());

        if (price >= min && price <= max) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }
    });
};

minRange.addEventListener("input", updatePrice);
maxRange.addEventListener("input", updatePrice);

minRange.addEventListener("input", filterProducts);
maxRange.addEventListener("input", filterProducts);

priceButton.addEventListener("click", () => {
    priceDropdown.classList.toggle("active");
});

updatePrice();
filterProducts();

