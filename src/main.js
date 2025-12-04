const slides = document.getElementById("slides");
const totalSlides = slides.children.length;
const pagination = document.getElementById("pagination");
let index = 0;

// Pagination
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("div");
  dot.className = "w-3 h-3 bg-gray-300 rounded-full cursor-pointer";
  dot.dataset.index = i;
  pagination.appendChild(dot);
}

function updateSlider() {
  slides.style.transform = `translateX(-${index * 100}%)`;
  [...pagination.children].forEach((dot, i) => {
    dot.className =
      "w-2 h-2 rounded-full cursor-pointer transition " +
      (i === index ? "bg-gray-800 scale-110" : "bg-gray-300");
  });
}

updateSlider();

document.getElementById("next").onclick = () => {
  index = (index + 1) % totalSlides;
  updateSlider();
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + totalSlides) % totalSlides;
  updateSlider();
};

[...pagination.children].forEach(dot => {
  dot.onclick = () => {
    index = parseInt(dot.dataset.index);
    updateSlider();
  };
});

// 💫 AUTO-SLIDE
setInterval(() => {
  index = (index + 1) % totalSlides;
  updateSlider();
}, 4000);

