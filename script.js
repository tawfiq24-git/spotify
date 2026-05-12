const tracks = [
    {
        title: "Epic Red Sea Inspired BGM",
        artist: "Infinite NCS Music",
        album: "Epic Anthems",
        dateAdded: "May 11, 2026",
        duration: "02:15",
        cover: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=200&auto=format&fit=crop",
        src: "https://res.cloudinary.com/drkb048xf/video/upload/v1778499088/infinitencsmusic-epic-red-sea-inspired-bgm-404068_wzupck.mp3"
    },
    {
        title: "Animal Movie Entry BGM (Powerful Villain Theme)",
        artist: "Infinite NCS Music",
        album: "Movie Themes",
        dateAdded: "May 10, 2026",
        duration: "01:45",
        cover: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=200&auto=format&fit=crop",
        src: "https://res.cloudinary.com/drkb048xf/video/upload/v1778499088/infinitencsmusic-animal-movie-entry-bgm-powerful-villain-theme-no-copyright-438438_rvoajw.mp3"
    },
    {
        title: "Kanmoodi Thirakkumpothu BGM",
        artist: "Dinu Infinity",
        album: "Infinity Vibes",
        dateAdded: "May 09, 2026",
        duration: "03:10",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=200&auto=format&fit=crop",
        src: "https://res.cloudinary.com/drkb048xf/video/upload/v1778499083/dinuinfinity-kanmoodi-thirakkumpothu-bgm-by-dinu-infinity-219007_le1qn1.mp3"
    }
];

let currentTrackIndex = 0;
let isPlaying = false;
const audio = new Audio();
// Need to handle CORS for some audio streams if we try to manipulate them, but for basic playback it's fine.

// DOM Elements
const playPauseBtn = document.getElementById('play-pause-btn');
const mainPlayBtn = document.getElementById('main-play-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeProgress = document.getElementById('volume-progress');
const volumeContainer = document.getElementById('volume-container');

// Player Info Elements
const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');

// Container for track list
const tracksContainer = document.getElementById('tracks-container');

function initPlayer() {
    renderTrackList();
    loadTrack(currentTrackIndex);
}

function renderTrackList() {
    tracksContainer.innerHTML = '';
    tracks.forEach((track, index) => {
        const trackEl = document.createElement('div');
        trackEl.classList.add('track-item');
        if (index === currentTrackIndex) trackEl.classList.add('playing');
        
        trackEl.innerHTML = `
            <div class="col track-number">
                <span>${index + 1}</span>
                <i class="fa-solid fa-play"></i>
            </div>
            <div class="col track-title">
                <img src="${track.cover}" alt="Cover">
                <div class="track-title-info">
                    <span class="track-title-text">${track.title}</span>
                    <span class="track-artist">${track.artist}</span>
                </div>
            </div>
            <div class="col col-album">${track.album}</div>
            <div class="col col-date">${track.dateAdded}</div>
            <div class="col col-duration">${track.duration}</div>
        `;

        trackEl.addEventListener('click', () => {
            currentTrackIndex = index;
            loadTrack(currentTrackIndex);
            playTrack();
        });

        tracksContainer.appendChild(trackEl);
    });
}

function updateTrackListHighlight() {
    const trackItems = document.querySelectorAll('.track-item');
    trackItems.forEach((item, index) => {
        if (index === currentTrackIndex) {
            item.classList.add('playing');
            // update icon if playing
        } else {
            item.classList.remove('playing');
        }
    });
}

function loadTrack(index) {
    const track = tracks[index];
    audio.src = track.src;
    
    currentCover.src = track.cover;
    currentCover.style.display = 'block';
    currentTitle.textContent = track.title;
    currentArtist.textContent = track.artist;
    
    // reset progress
    progress.style.width = '0%';
    currentTimeEl.textContent = '0:00';
    totalTimeEl.textContent = track.duration; // Use hardcoded for initial display, audio metadata will update it

    updateTrackListHighlight();
}

function playTrack() {
    isPlaying = true;
    playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    mainPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    audio.play().catch(err => console.error("Playback prevented", err));
}

function pauseTrack() {
    isPlaying = false;
    playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    mainPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    audio.pause();
}

function togglePlayPause() {
    if (isPlaying) {
        pauseTrack();
    } else {
        playTrack();
    }
}

function prevTrack() {
    currentTrackIndex--;
    if (currentTrackIndex < 0) {
        currentTrackIndex = tracks.length - 1;
    }
    loadTrack(currentTrackIndex);
    playTrack();
}

function nextTrack() {
    currentTrackIndex++;
    if (currentTrackIndex > tracks.length - 1) {
        currentTrackIndex = 0;
    }
    loadTrack(currentTrackIndex);
    playTrack();
}

function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    if (isNaN(duration)) return;
    
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // format time
    const currentMins = Math.floor(currentTime / 60);
    const currentSecs = Math.floor(currentTime % 60);
    currentTimeEl.textContent = `${currentMins}:${currentSecs < 10 ? '0' : ''}${currentSecs}`;

    const durationMins = Math.floor(duration / 60);
    const durationSecs = Math.floor(duration % 60);
    if (!isNaN(durationMins)) {
         totalTimeEl.textContent = `${durationMins}:${durationSecs < 10 ? '0' : ''}${durationSecs}`;
    }
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    if (!isNaN(duration)) {
        audio.currentTime = (clickX / width) * duration;
    }
}

function setVolume(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const volume = clickX / width;
    audio.volume = volume;
    volumeProgress.style.width = `${volume * 100}%`;
}

// Event Listeners
playPauseBtn.addEventListener('click', togglePlayPause);
mainPlayBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', prevTrack);
nextBtn.addEventListener('click', nextTrack);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextTrack);
progressContainer.addEventListener('click', setProgress);
volumeContainer.addEventListener('click', setVolume);

// Topbar scroll effect
const mainContent = document.querySelector('.main-content');
const topbar = document.querySelector('.topbar');

mainContent.addEventListener('scroll', () => {
    if (mainContent.scrollTop > 50) {
        topbar.classList.add('scrolled');
    } else {
        topbar.classList.remove('scrolled');
    }
});

// Initialize
initPlayer();
