  const audio = document.getElementById('horrorAudio');

    function toggleMusic() {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    }