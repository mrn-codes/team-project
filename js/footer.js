const footerDescription = document.getElementById("footerDescription");
const footerToggle = document.getElementById("footerToggle");

if (footerDescription && footerToggle) {

    footerToggle.addEventListener("click", function () {

        footerDescription.classList.toggle("expanded");

        if (footerDescription.classList.contains("expanded")) {
            footerToggle.innerHTML = 'مشاهده کمتر <span>‹</span>';
        } else {
            footerToggle.innerHTML = 'مشاهده بیشتر <span>‹</span>';
        }
    })
}
