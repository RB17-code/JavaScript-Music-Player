
const songs = [
    {
        title: "Hate that Made you Love Me",
        artist: "Ariana Grande",
        src: "songs/song1.mp3",
        cover: "cover/Hate that - cover.jpeg"
    },
    {
        title: "On the Floor",
        artist: "Jennifer Lopez",
        src: "songs/song2.mp3",
        cover: "cover/On the floor - cover.jpeg"
    },
    {
        title: "Dandelions",
        artist: "Ruth B.",
        src: "songs/song3.mp3",
        cover: "cover/Dandelions cover.jpeg"
    }
];

const audio = new Audio();

let currentSong = 0;
let isPlaying = false;

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");

// Load a song
function loadSong(index) {
    const song = songs[index];

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;

    audio.src = song.src;
    audio.load();

    progress.value = 0;

    displayPlaylist();
}

// Play song
function playSong() {
    audio.play()
        .then(() => {
            isPlaying = true;
            playBtn.textContent = "⏸";
        })
        .catch(error => {
            console.error("Unable to play audio:", error);
        });
}

// Pause song
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
}

// Play/Pause button
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next song
function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    playSong();
}

// Previous song
function prevSong() {
    currentSong =
        (currentSong - 1 + songs.length) % songs.length;

    loadSong(currentSong);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Update progress bar
audio.addEventListener("timeupdate", () => {
    if (!audio.duration || !isFinite(audio.duration)) return;

    const percent =
        (audio.currentTime / audio.duration) * 100;

    progress.value = percent;

    currentTime.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);
});

// Format seconds into minutes
function formatTime(time) {
    if (!isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// Seek using progress bar
progress.addEventListener("input", () => {
    if (isFinite(audio.duration)) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// Volume control
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

audio.volume = volume.value;

// Automatically play next song
audio.addEventListener("ended", nextSong);

// Display playlist
function displayPlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const li = document.createElement("li");

        li.textContent = `${song.title} - ${song.artist}`;

        if (index === currentSong) {
            li.classList.add("active");
        }

        li.addEventListener("click", () => {
            currentSong = index;
            loadSong(currentSong);
            playSong();
        });

        playlist.appendChild(li);
    });
}

// Initial setup
loadSong(currentSong);
