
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