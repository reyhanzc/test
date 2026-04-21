// === AUDIO CONTROL ===
const audio = document.getElementById('birthdaySong');
const musicBtn = document.getElementById('musicToggle');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        musicBtn.innerHTML = '<i class="fas fa-music-slash"></i>';
    } else {
        audio.play();
        musicBtn.innerHTML = '<i class="fas fa-music"></i>';
    }
    isPlaying = !isPlaying;
});

// === CAKE CANDLES ===
let candlesLit = 3;

function blowCandles() {
    candlesLit = 0;
    document.querySelectorAll('.flame').forEach((flame, index) => {
        setTimeout(() => {
            flame.style.animation = 'none';
            flame.style.opacity = '0';
            createFireworks();
        }, index * 200);
    });
    
    setTimeout(() => {
        alert('🎉 Selamat! Lilin sudah padam! 🎂');
        // Reset candles
        setTimeout(() => {
            document.querySelectorAll('.flame').forEach(flame => {
                flame.style.opacity = '1';
                flame.style.animation = 'flicker 1.5s infinite';
            });
            candlesLit = 3;
        }, 2000);
    }, 800);
}

// === PHOTO GALLERY ===
const photos = [
    '