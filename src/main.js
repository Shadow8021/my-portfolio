const slides = document.getElementById("slides");
const totalSlides = slides.children.length;
const pagination = document.getElementById("pagination");
let index = 0;

// Créer les points de pagination
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("div");
  dot.className = "w-3 h-3 bg-gray-300 rounded-full cursor-pointer";
  dot.dataset.index = i;
  pagination.appendChild(dot);
}

// Fonction d'affichage
function updateSlider() {
  slides.style.transform = `translateX(-${index * 100}%)`;

  // Mettre à jour les points
  [...pagination.children].forEach((dot, i) => {
    dot.className =
      "w-3 h-3 rounded-full cursor-pointer transition " +
      (i === index ? "bg-gray-800 scale-110" : "bg-gray-300");
  });
}

updateSlider();

// Navigation boutons
document.getElementById("next").onclick = () => {
  index = (index + 1) % totalSlides;
  updateSlider();
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + totalSlides) % totalSlides;
  updateSlider();
};

// Navigation via pagination
[...pagination.children].forEach(dot => {
  dot.onclick = () => {
    index = parseInt(dot.dataset.index);
    updateSlider();
  };
});
