var images = document.querySelectorAll(".images img");
var background = document.querySelector(".background");
var backgroundImg = document.querySelector(".background .imgcontainer img");
let currentIndex = 0;

images.forEach((img, index) => {
  img.addEventListener("click", () => {
    openbackground(index);
  });
});

function openbackground(index) {
  currentIndex = index;
  backgroundImg.src = images[currentIndex].src;
  background.style.display = "flex";
}

var close = document.querySelector(".close");
close.addEventListener("click", function () {
  background.style.display = "none";
});

var prev = document.querySelector(".nav-btn.previous");
prev.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  backgroundImg.src = images[currentIndex].src;
});

var next = document.querySelector(".nav-btn.next");
next.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % images.length;
  backgroundImg.src = images[currentIndex].src;
});

background.addEventListener("click", (e) => {
  if (e.target === background) {
    background.style.display = "none";
  }
});

document.addEventListener("keydown", (e) => {
  if (background.style.display === "flex") {
    if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % images.length;
      backgroundImg.src = images[currentIndex].src;
    } else if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      backgroundImg.src = images[currentIndex].src;
    } else if (e.key === "Escape") {
      background.style.display = "none";
    }
  }
});
