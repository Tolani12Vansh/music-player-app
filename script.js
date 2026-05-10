// --- Required Data Structure ---
const songs = [
    { id: 1, name: "Shape Of You", artist: "Ed Sheeran", genre: "Pop", img: "temp1.jpg", source: "shape-of-you.m4a" },
    { id: 2, name: "All Of Me", artist: "John Legend", genre: "Pop", img: "temp2.jpg", source: "all-of-me.m4a" },
    { id: 3, name: "Someone Like You", artist: "Adele", genre: "Pop", img: "temp3.jpg", source: "someone-like-you.m4a" },
    { id: 4, name: "Wonderwall", artist: "Oasis", genre: "Rock", img: "temp4.jpg", source: "wonderwall.m4a" },
    { id: 5, name: "Sugar", artist: "Maroon 5", genre: "Hip Hop", img: "temp5.jpg", source: "sugar.m4a" },
    { id: 6, name: "Locked Away", artist: "R. City", genre: "Hip Hop", img: "temp6.jpg", source: "locked-away.m4a" }
];

let playlists = {};

// Global State
let currentFilteredSongs = [...songs];
let currentSongIndex = 0; 
let currentActivePlaylist = null;

const audioPlayer = document.getElementById('audio-player');

// --- Required: toggleTheme using data-theme ---
function toggleTheme() {
    const htmlEl = document.documentElement;
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
}

// --- Required: showSongs (with Genre + Search Filter) ---
function showSongs() {
    const filterValue = document.getElementById('genre-filter').value;
    const searchValue = document.getElementById('song-search').value.toLowerCase();
    const listDiv = document.getElementById('songs-list');
    
    listDiv.innerHTML = '';

    currentFilteredSongs = songs.filter(song => {
        const matchGenre = filterValue === 'All' || song.genre === filterValue;
        const matchSearch = song.name.toLowerCase().includes(searchValue) || song.artist.toLowerCase().includes(searchValue);
        return matchGenre && matchSearch;
    });

    currentFilteredSongs.forEach((song, index) => {
        const btn = document.createElement('button');
        btn.className = 'song-item';
        
        const textSpan = document.createElement('span');
        textSpan.innerText = `${song.name} - ${song.artist.split(" ")[0]}`; 
        
        btn.appendChild(textSpan);
        
        btn.onclick = () => {
            currentSongIndex = index;
            renderCurrentSong();
        };
        listDiv.appendChild(btn);
    });
}

// --- Required: renderCurrentSong ---
function renderCurrentSong() {
    if(currentFilteredSongs.length === 0) return;
    
    const song = currentFilteredSongs[currentSongIndex];
    
    document.getElementById('current-song-img').src = song.img;
    document.getElementById('current-song-name').innerText = song.name;
    document.getElementById('current-song-artist').innerText = song.artist;
    
    audioPlayer.src = song.source;
    audioPlayer.play();
}

function nextSong() {
    if (currentFilteredSongs.length === 0) return;
    currentSongIndex++;
    if (currentSongIndex >= currentFilteredSongs.length) {
        currentSongIndex = 0; 
    }
    renderCurrentSong();
}

function prevSong() {
    if (currentFilteredSongs.length === 0) return;
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = currentFilteredSongs.length - 1; 
    }
    renderCurrentSong();
}

// --- Required: createPlaylist ---
function createPlaylist() {
    const input = document.getElementById('playlist-name');
    const name = input.value.trim();
    
    if (!name) return;
    if (playlists[name]) {
        alert("Playlist already exists!");
        return;
    }
    
    playlists[name] = [];
    input.value = '';
    currentActivePlaylist = name; 
    
    renderPlaylists();
    renderPlaylistSong();
}

// Required Additional Task: Search Playlist
function renderPlaylists() {
    const searchValue = document.getElementById('playlist-search').value.toLowerCase();
    const listDiv = document.getElementById('all-playlists');
    listDiv.innerHTML = '';
    
    Object.keys(playlists).forEach(name => {
        if (!name.toLowerCase().includes(searchValue)) return;

        const btn = document.createElement('button');
        btn.className = 'song-item';
        btn.innerText = name;
        
        btn.onclick = () => {
            currentActivePlaylist = name;
            renderPlaylistSong();
        };
        listDiv.appendChild(btn);
    });
}

// --- Required: renderPlaylistSong ---
function renderPlaylistSong() {
    const container = document.getElementById('current-playlist-songs');
    container.innerHTML = '';
    
    if (!currentActivePlaylist) return;
    
    const songIds = playlists[currentActivePlaylist];
    
    songIds.forEach(id => {
        const song = songs.find(s => s.id === id);
        if(!song) return;
        
        const btn = document.createElement('button');
        btn.className = 'song-item';
        
        const textSpan = document.createElement('span');
        textSpan.innerText = `${song.name} - ${song.artist.split(" ")[0]}`;
        
        // Click to play
        textSpan.onclick = (e) => {
            e.stopPropagation(); // Prevent triggering button click
            const indexInFiltered = currentFilteredSongs.findIndex(s => s.id === song.id);
            if (indexInFiltered !== -1) {
                currentSongIndex = indexInFiltered;
                renderCurrentSong();
            }
        };

        // Required Additional Task: Remove song from playlist
        const removeBtn = document.createElement('span');
        removeBtn.className = 'remove-btn';
        removeBtn.innerText = 'X';
        removeBtn.title = "Remove from playlist";
        removeBtn.onclick = (e) => {
            e.stopPropagation();
            removeFromPlaylist(currentActivePlaylist, id);
        };

        btn.appendChild(textSpan);
        btn.appendChild(removeBtn);
        container.appendChild(btn);
    });
}

function removeFromPlaylist(playlistName, songId) {
    playlists[playlistName] = playlists[playlistName].filter(id => id !== songId);
    renderPlaylistSong();
}

// --- Required: addToPlaylist ---
function addToPlaylist() {
    if (currentFilteredSongs.length === 0) return;
    if (!currentActivePlaylist) {
        alert("Please create or select a playlist first!");
        return;
    }
    
    const currentSongId = currentFilteredSongs[currentSongIndex].id;
    
    if (playlists[currentActivePlaylist].includes(currentSongId)) {
        alert("Song is already in this playlist.");
        return;
    }
    
    playlists[currentActivePlaylist].push(currentSongId);
    renderPlaylistSong();
}

// --- Initialization ---
window.onload = () => {
    showSongs();
    renderPlaylists();
    
    if (songs.length > 0) {
        const song = songs[0];
        document.getElementById('current-song-img').src = song.img;
        document.getElementById('current-song-name').innerText = song.name;
        document.getElementById('current-song-artist').innerText = song.artist;
        audioPlayer.src = song.source;
    }
};