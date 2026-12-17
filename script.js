
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const album = document.getElementById("album");

const songs = [
    {
        title: "Song One",
        artist: "Artist One",
        file: "songs/song1.mp3"
    },
    {
        title: "Song Two",
        artist: "Artist Two",
        file: "songs/song2.mp3"
    },
    {
        title: "Song Three",
        artist: "Artist Three",
        file: "songs/song3.mp3"
    },
    {
        title: "Song Four",
        artist: "Artist Four",
        file: "songs/song4.mp3"
    }
];

let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// Load Song
function loadSong(index) {
    songIndex = index;

    audio.src = songs[index].file;

    document.getElementById("songTitle").textContent =
        songs[index].title;

    document.getElementById("artist").textContent =
        songs[index].artist;

    updatePlaylist();
}

// Play Song
function playSong() {
    if (!audio.src) {
        loadSong(songIndex);
    }

    audio.play().then(() => {
        isPlaying = true;
        playBtn.textContent = "⏸";
        album.classList.add("playing");
    }).catch(error => {
        alert("Unable to play. Check your MP3 file.");
    });
}

// Pause Song
function pauseSong() {
    audio.pause();
    isPlaying = false;

    playBtn.textContent = "▶";
    album.classList.remove("playing");
}

// Play / Pause
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next Song
function nextSong() {
    if (isShuffle && songs.length > 1) {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === songIndex);

        songIndex = randomIndex;
    } else {
        songIndex = (songIndex + 1) % songs.length;
    }

    loadSong(songIndex);
    playSong();
}

// Previous Song
function previousSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;

    loadSong(songIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);

// Progress Bar
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value =
            (audio.currentTime / audio.duration) * 100;

        document.getElementById("currentTime").textContent =
            formatTime(audio.currentTime);
    }
});

audio.addEventListener("loadedmetadata", () => {
    document.getElementById("duration").textContent =
        formatTime(audio.duration);
});

// Seek Song
progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// Volume Control
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

audio.volume = 0.7;

// Time Format
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return min + ":" + String(sec).padStart(2, "0");
}

// Shuffle
const shuffleBtn = document.getElementById("shuffleBtn");

shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
});

// Repeat
const repeatBtn = document.getElementById("repeatBtn");

repeatBtn.addEventListener("click", () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active", isRepeat);
    audio.loop = isRepeat;
});

// Auto Next
audio.addEventListener("ended", () => {
    if (!isRepeat) {
        nextSong();
    }
});

// Playlist
function updatePlaylist() {
    const songList = document.getElementById("songList");

    songList.innerHTML = "";

    songs.forEach((song, index) => {
        const item = document.createElement("div");

        item.className = "song" +
            (index === songIndex ? " active" : "");

        item.innerHTML = `
            <span>🎵 ${song.title}</span>
            <span>▶</span>
        `;

        item.addEventListener("click", () => {
            loadSong(index);
            playSong();
        });

        songList.appendChild(item);
    });
}

// Dark / Light Mode
document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("light");

    document.getElementById("themeBtn").textContent =
        document.body.classList.contains("light") ? "☀️" : "🌙";
});

// Initial Setup
loadSong(0);
