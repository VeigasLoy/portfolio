document.addEventListener('DOMContentLoaded', () => {
    const audioPlayer = document.getElementById('audio-player');
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const trackTitle = document.getElementById('track-title');

    const playlist = [
        {
            title: 'New Hope',
            src: 'new-hope.ogg'
        },
        {
            title: 'Yellow Forest',
            src: 'yellow-forest.ogg'
        }
    ];

    let currentTrackIndex = 0;
    let isPlaying = false;

    function loadTrack(trackIndex) {
        if (trackTitle && audioPlayer) {
            const track = playlist[trackIndex];
            trackTitle.textContent = track.title;
            audioPlayer.src = track.src;
        }
    }

    function playTrack() {
        isPlaying = true;
        if(audioPlayer) audioPlayer.play();
        if(playBtn) playBtn.textContent = '||';
    }

    function pauseTrack() {
        isPlaying = false;
        if(audioPlayer) audioPlayer.pause();
        if(playBtn) playBtn.textContent = '>';
    }

    function playPause() {
        if (isPlaying) {
            pauseTrack();
        } else {
            playTrack();
        }
    }

    function nextTrack() {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
        loadTrack(currentTrackIndex);
        playTrack();
    }

    function prevTrack() {
        currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
        loadTrack(currentTrackIndex);
        playTrack();
    }

    if(playBtn && nextBtn && prevBtn) {
        playBtn.addEventListener('click', playPause);
        nextBtn.addEventListener('click', nextTrack);
        prevBtn.addEventListener('click', prevTrack);
    }

    // Load the first track
    loadTrack(currentTrackIndex);
});