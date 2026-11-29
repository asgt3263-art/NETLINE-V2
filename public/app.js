// XNETLINE App Navigation

const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".bottom-nav button");

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    const screenName = button.dataset.screen;

    screens.forEach(screen => {
      screen.classList.remove("active");
    });

    document.getElementById(screenName).classList.add("active");
  });
});

// Photo Carousel

const photos = [
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"
];

let photoIndex = 0;

const carouselImage = document.getElementById("carouselImage");
const photoCount = document.getElementById("photoCount");

function showPhoto() {
  carouselImage.src = photos[photoIndex];
  photoCount.textContent = `${photoIndex + 1}/3`;
}

document.getElementById("nextPhoto").addEventListener("click", () => {
  photoIndex = (photoIndex + 1) % photos.length;
  showPhoto();
});

document.getElementById("prevPhoto").addEventListener("click", () => {
  photoIndex = (photoIndex - 1 + photos.length) % photos.length;
  showPhoto();
});

// Reels Demo Navigation

const reelTitles = [
  "XNETLINE Reels",
  "Travel Moments",
  "Beautiful Nature"
];

const reelCaptions = [
  "अपनी दुनिया, अपनी कहानी ✨",
  "नई जगह, नए अनुभव 🌍",
  "प्रकृति की खूबसूरती 🌿"
];

let reelIndex = 0;

function showReel() {
  document.getElementById("reelTitle").textContent =
    reelTitles[reelIndex];

  document.getElementById("reelCaption").textContent =
    reelCaptions[reelIndex];

  document.getElementById("reelNumber").textContent =
    `${reelIndex + 1} / ${reelTitles.length}`;
}

document.getElementById("nextReel").addEventListener("click", () => {
  reelIndex = (reelIndex + 1) % reelTitles.length;
  showReel();
});

document.getElementById("prevReel").addEventListener("click", () => {
  reelIndex = (reelIndex - 1 + reelTitles.length) % reelTitles.length;
  showReel();
});

// Demo Stars

let stars = 50;

document.getElementById("boostBtn").addEventListener("click", () => {
  if (stars >= 10) {
    stars -= 10;
    document.getElementById("stars").textContent = stars;
    alert("10 Stars इस्तेमाल हुए! ⭐");
  } else {
    alert("आपके पास पर्याप्त Stars नहीं हैं।");
  }
});

showPhoto();
showReel();
