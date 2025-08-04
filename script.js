const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const muteBtn = document.getElementById("mute");
const cover = document.getElementById("cover");
const title = document.getElementById("audio-title");
const timeDisplay = document.getElementById("time-display");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

// ✅ Track list
const tracks = [
  {
    title: "Believer - Imagine Dragons",
    file: "./Assets/Imagine Dragons - Believer (Lyrics).mp3",
    cover: "./Assets/4480691.jpg"
  },
  {
    title: "I never give up - Artist",
    file: "./Assets/never.mp3",
    cover: "./Assets/cover1.jpg"
  },
  {
    title: "Thunder - Imagine Dragons",
    file: "./Assets/thunder.mp3",
    cover: "./Assets/cover2.jpg"
  }
];

let currentTrack = 0;
let isPlaying = false;

// ✅ Load track
function loadTrack(index) {
  const track = tracks[index];
  audio.src = track.file;
  title.textContent = track.title;
  cover.src = track.cover;
  progress.value = 0;
  timeDisplay.textContent = "00:00 / 00:00";
}

loadTrack(currentTrack);

// ✅ Play/Pause toggle
playBtn.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
  } else {
    audio.play();
  }
});

audio.addEventListener("play", () => {
  isPlaying = true;
  playBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`;
  cover.classList.add("rotate");
});

audio.addEventListener("pause", () => {
  isPlaying = false;
  playBtn.innerHTML = `<i class="fa-solid fa-play"></i>`;
  cover.classList.remove("rotate");
});

// ✅ Next / Previous
nextBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % tracks.length;
  loadTrack(currentTrack);
  audio.play();
});

prevBtn.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
  audio.play();
});

// ✅ Progress Bar
audio.addEventListener("timeupdate", () => {
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progress.value = progressPercent || 0;

  // Time format
  const currentMin = Math.floor(audio.currentTime / 60);
  const currentSec = Math.floor(audio.currentTime % 60).toString().padStart(2, "0");
  const durationMin = Math.floor(audio.duration / 60);
  const durationSec = Math.floor(audio.duration % 60).toString().padStart(2, "0");

  if (!isNaN(audio.duration)) {
    timeDisplay.textContent = `${currentMin}:${currentSec} / ${durationMin}:${durationSec}`;
  }
});

progress.addEventListener("input", () => {
  const seekTime = (progress.value / 100) * audio.duration;
  audio.currentTime = seekTime;
});

// ✅ Volume and Mute
volume.addEventListener("input", () => {
  audio.volume = volume.value;
  muteBtn.innerHTML = audio.volume === 0
    ? `<i class="fa-solid fa-volume-xmark"></i>`
    : `<i class="fa-solid fa-volume-high"></i>`;
});

muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteBtn.innerHTML = audio.muted
    ? `<i class="fa-solid fa-volume-xmark"></i>`
    : `<i class="fa-solid fa-volume-high"></i>`;
});



