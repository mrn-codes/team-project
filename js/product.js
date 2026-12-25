//swiper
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

<<<<<<< HEAD
=======
//point of view
const goToReviews = document.querySelector(".go-to-reviews");
const reviewsSection = document.querySelector(".reviews");

goToReviews.addEventListener("click", function() {
    reviewsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// choese main pic
const mainImage = document.querySelector(".main-image img");

const thumbnails = document.querySelectorAll(".thumbnails img");

thumbnails.forEach(function (thumbnail) {

    thumbnail.addEventListener("click", function () {

        const newImage = this.src;

        mainImage.src = newImage;

    });

});

// choese size
const sizeButtons = document.querySelectorAll(".sizes button");

const selectedSize = document.querySelector("#selectedSize");

sizeButtons.forEach(function(sizeButton) {

    sizeButton.addEventListener("click", function() {

        sizeButtons.forEach(function(button) {
            button.classList.remove("active");
        });

        this.classList.add("active");

        selectedSize.textContent = this.dataset.size;

    });

});


// free code
const couponCode = document.querySelector("#couponCode");

const copyButton = document.querySelector(".copy-coupon");

const copyMessage = document.querySelector("#copyMessage");

copyButton.addEventListener("click", async function() {

    const code = couponCode.textContent.trim();

    try {

        await navigator.clipboard.writeText(code);

        copyMessage.textContent = "کد تخفیف کپی شد!";

        copyButton.innerHTML = '<i class="fa-solid fa-check"></i>';

        setTimeout(function() {
            copyButton.innerHTML = '<i class="fa-solid fa-copy"></i>';
            copyMessage.textContent = "";
        }, 2000);

    } catch (error) {

        copyMessage.textContent = "کپی انجام نشد!";

        console.log(error);

    }

});

// select all favorite buttons
const favoriteButtons = document.querySelectorAll(".favorite");

favoriteButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        this.classList.toggle("active");

        if (this.classList.contains("active")) {
            this.textContent = "♥";
        } else {
            this.textContent = "♡";
        }
    });
});

//like ans dislike
const voteButtons = document.querySelectorAll(".vote-btn");

voteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const commentItem = this.closest(".comment-item");

        const buttons = commentItem.querySelectorAll(".vote-btn");

        const wasActive = this.classList.contains("active");

        buttons.forEach(function(btn) {

            btn.classList.remove("active");

            btn.querySelector("span").textContent = 0;

        });

        if (!wasActive) {

            this.classList.add("active");

            this.querySelector("span").textContent = 1;

        }

    });

});

//list
const modal = document.getElementById("listModal");
const content = document.getElementById("listContent");
const confirmBtn = document.getElementById("confirmList");

let selectedList = "";

document.getElementById("openList").addEventListener("click", () => {
  modal.style.display = "flex";
});

document.getElementById("closeList").addEventListener("click", closeModal);

document.getElementById("backList").addEventListener("click", () => {
  showMainContent();
});

document.getElementById("createList").addEventListener("click", () => {
  content.innerHTML = `
    <input
      type="text"
      id="listName"
      placeholder="نام لیست را وارد کنید"
    >
  `;

  const input = document.getElementById("listName");

  input.focus();

  input.addEventListener("input", () => {
    confirmBtn.disabled = !input.value.trim();
  });

  confirmBtn.disabled = true;
});

confirmBtn.addEventListener("click", () => {
  const input = document.getElementById("listName");

  if (!input || !input.value.trim()) return;

  selectedList = input.value.trim();

  alert("لیست «" + selectedList + "» ساخته شد.");

  closeModal();
});

function showMainContent() {
  content.innerHTML = `
    <div class="create-list" id="createList">
      <span>ساخت لیست جدید</span>
      <span class="plus">+</span>
    </div>
  `;

  confirmBtn.disabled = true;

  document.getElementById("createList").addEventListener("click", () => {
    content.innerHTML = `
      <input type="text" id="listName"
      placeholder="نام لیست را وارد کنید">
    `;

    const input = document.getElementById("listName");
    input.focus();

    input.addEventListener("input", () => {
      confirmBtn.disabled = !input.value.trim();
    });
  });
}

function closeModal() {
  modal.style.display = "none";
  showMainContent();
}

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

//pov form
const commentOverlay = document.getElementById("commentOverlay");
const openComment = document.getElementById("openComment");
const closeComment = document.getElementById("closeComment");
const commentText = document.getElementById("commentText");
const submitComment = document.getElementById("submitComment");

openComment.addEventListener("click", () => {
  commentOverlay.style.display = "flex";
  document.body.style.overflow = "hidden";
});

function closeCommentModal() {
  commentOverlay.style.display = "none";
  document.body.style.overflow = "";
}

closeComment.addEventListener("click", closeCommentModal);

commentOverlay.addEventListener("click", (e) => {
  if (e.target === commentOverlay) {
    closeCommentModal();
  }
});

commentText.addEventListener("input", () => {
  submitComment.disabled = !commentText.value.trim();
});

submitComment.addEventListener("click", () => {

  const text = commentText.value.trim();

  if (!text) return;

  alert("دیدگاه شما با موفقیت ثبت شد.");

  commentText.value = "";
  submitComment.disabled = true;

  closeCommentModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCommentModal();
  }
});

//size guide
const sizeGuideBtn = document.getElementById("sizeGuideBtn");
const sizeOverlay = document.getElementById("sizeOverlay");
const sizeClose = document.getElementById("sizeClose");

sizeGuideBtn.addEventListener("click", function(e) {
  e.preventDefault();
  sizeOverlay.style.display = "flex";
  document.body.style.overflow = "hidden";
});

function closeSizeGuide() {
  sizeOverlay.style.display = "none";
  document.body.style.overflow = "";
}

sizeClose.addEventListener("click", closeSizeGuide);

sizeOverlay.addEventListener("click", function(e) {
  if (e.target === sizeOverlay) {
    closeSizeGuide();
  }
});

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    closeSizeGuide();
  }
});

//read more

const openSpecs = document.getElementById("openSpecs");
const closeSpecs = document.getElementById("closeSpecs");
const specsOverlay = document.getElementById("specsOverlay");

if (openSpecs && closeSpecs && specsOverlay) {

    openSpecs.addEventListener("click", function () {
        specsOverlay.classList.add("active");
        document.body.classList.add("modal-open");
    });

    function closeSpecsModal() {
        specsOverlay.classList.remove("active");
        document.body.classList.remove("modal-open");
    }

    closeSpecs.addEventListener("click", closeSpecsModal);

    specsOverlay.addEventListener("click", function (event) {
        if (event.target === specsOverlay) {
            closeSpecsModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeSpecsModal();
        }
    });

}

>>>>>>> ee1fc38c9932f5abed5a52b1c0066e6d04eb2e7b

