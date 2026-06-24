const songs = [
    {
        title: "Unkena Urukenan",
        artist: "Tamil Melody",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"

    },
    {
        title: "Love Beats",
        artist: "Music Band",
        src: "songs/song2.mp3"
    },
    {
        title: "Dream Melody",
        artist: "Singer X",
        src: "songs/song3.mp3"
    }
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const durationEl = document.getElementById("duration");
const currentTimeEl = document.getElementById("currentTime");

const playlist = document.getElementById("playlist");

let currentSong = 0;

function loadSong(index){
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
    audio.src = songs[index].src;
}

loadSong(currentSong);

// Play / Pause
playBtn.addEventListener("click", () => {

    if(audio.paused){
        audio.play();
        playBtn.textContent = "⏸";
    }
    else{
        audio.pause();
        playBtn.textContent = "▶";
    }
});

// Next Song
nextBtn.addEventListener("click", () => {
    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
});

// Previous Song
prevBtn.addEventListener("click", () => {
    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
});

// Progress Bar Update
audio.addEventListener("timeupdate", () => {

    progress.value =
        (audio.currentTime / audio.duration) * 100 || 0;

    currentTimeEl.textContent =
        formatTime(audio.currentTime);
});

// Duration
audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent =
        formatTime(audio.duration);
});

// Seek Song
progress.addEventListener("input", () => {

    audio.currentTime =
        (progress.value / 100) * audio.duration;
});

// Volume Control
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Time Format
function formatTime(time){

    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);

    return `${min}:${sec < 10 ? "0"+sec : sec}`;
}

// Playlist
songs.forEach((song,index)=>{

    const li = document.createElement("li");

    li.textContent =
        `${song.title} - ${song.artist}`;

    li.addEventListener("click",()=>{

        currentSong = index;

        loadSong(currentSong);

        audio.play();

        playBtn.textContent = "⏸";
    });

    playlist.appendChild(li);
});

// Autoplay Next Song
audio.addEventListener("ended",()=>{

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);

    audio.play();
});