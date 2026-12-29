const audio = document.getElementById("backgroundMusic");
const toggle = document.getElementById("musicToggle");
const label = document.getElementById("musicLabel");
let isPlaying = false;

function updateMusicButton() {
  label.textContent = isPlaying ? "Jeda Musik" : "Putar Musik";
  toggle.setAttribute("aria-label", isPlaying ? "Jeda musik" : "Putar musik");
  toggle.classList.toggle("is-playing", isPlaying);
}

async function playMusic() {
  try {
    await audio.play();
    isPlaying = true;
    updateMusicButton();
  } catch (error) {
    isPlaying = false;
    updateMusicButton();
    label.textContent = "Klik untuk Musik";
  }
}

toggle.addEventListener("click", async () => {
  if (audio.paused) {
    await playMusic();
  } else {
    audio.pause();
    isPlaying = false;
    updateMusicButton();
  }
});

audio.addEventListener("pause", () => { isPlaying = false; updateMusicButton(); });
audio.addEventListener("play", () => { isPlaying = true; updateMusicButton(); });

// Coba autoplay. Jika browser memblokirnya, pengunjung dapat menekan tombol musik.
window.addEventListener("load", () => {
  playMusic();
});

// Reveal cards gently as they enter the viewport.
const revealItems = document.querySelectorAll(".journey-card, .value-card, .commitment-list li");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealItems.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}