const musicContainer = document.querySelector('.player-container');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const audio = document.getElementById('audio');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const currTime = document.getElementById('current-time');
const durTime = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');
const themeToggle = document.getElementById('theme-toggle');

// Song titles
const songs = [
    {
        title: 'Neon Geometry',
        artist: 'Unknown',
        cover: 'cover1.jpg',
        file: 'song1.mp3'
    },
    {
        title: 'Neon Horizon',
        artist: 'Retro Wave',
        cover: 'cover2.jpg',
        file: 'song2.mp3'
    },
    {
        title: 'Chill Beats',
        artist: 'LoFi Dreams',
        cover: 'cover3.jpg',
        file: 'song3.mp3'
    }
];

// Keep track of song
let songIndex = 0;

// Initially load song details into DOM
loadSong(songs[songIndex]);

// Update song details
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = `songs/${song.file}`;
    cover.src = `images/${song.cover}`;
}

// Play song
function playSong() {
    musicContainer.querySelector('.img-container').classList.add('playing');
    playBtn.classList.remove('fa-play');
    playBtn.classList.add('fa-pause');

    audio.play().catch(error => {
        console.error("Audio playback failed:", error);
    });
}

// Pause song
function pauseSong() {
    musicContainer.querySelector('.img-container').classList.remove('playing');
    playBtn.classList.add('fa-play');
    playBtn.classList.remove('fa-pause');

    audio.pause();
}

// Previous song
function prevSong() {
    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songs[songIndex]);

    playSong();
}

// Next song
function nextSong() {
    songIndex++;

    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }

    loadSong(songs[songIndex]);

    playSong();
}

// Update progress bar
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // Time update
    const curMins = Math.floor(currentTime / 60);
    const curSecs = Math.floor(currentTime % 60);
    
    if (curSecs < 10) {
        currTime.innerText = `${curMins}:0${curSecs}`;
    } else {
        currTime.innerText = `${curMins}:${curSecs}`;
    }

    const durMins = Math.floor(duration / 60);
    const durSecs = Math.floor(duration % 60);

    if (duration) {
         if (durSecs < 10) {
            durTime.innerText = `${durMins}:0${durSecs}`;
        } else {
            durTime.innerText = `${durMins}:${durSecs}`;
        }
    }
}

// Set progress bar
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
}

// Set Volume
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

// Event listeners
playBtn.addEventListener('click', () => {
    const isPlaying = musicContainer.querySelector('.img-container').classList.contains('playing');

    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Change song
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// Time/song update
audio.addEventListener('timeupdate', updateProgress);

// Song ends
audio.addEventListener('ended', nextSong);

// Click on progress bar
progressContainer.addEventListener('click', setProgress);

// Theme Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    if(document.body.classList.contains('dark-mode')){
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});
