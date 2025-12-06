
const volumeSlider = document.getElementById('volumeSlider');
const dogBtn = document.getElementById('btn-dog');
const dogSound = new Audio('dog.mp3');

dogBtn.addEventListener('click', function() {

    dogSound.volume = volumeSlider.value;
    dogSound.currentTime = 0;
    dogSound.play();
});


const clapBtn = document.getElementById('btn-clap');
const clapSound = new Audio('clap.mp3');

clapBtn.addEventListener('click', function() {
    clapSound.volume = volumeSlider.value;
    clapSound.currentTime = 0;
    clapSound.play();
});


const popBtn = document.getElementById('btn-pop');
const popSound = new Audio('pop.mp3');

popBtn.addEventListener('click', function() {
    popSound.volume = volumeSlider.value;
    popSound.currentTime = 0;
    popSound.play();
});


const laughBtn = document.getElementById('btn-laugh');
const laughSound = new Audio('laugh.mp3');

laughBtn.addEventListener('click', function() {
    laughSound.volume = volumeSlider.value;
    laughSound.currentTime = 0;
    laughSound.play();
});


const bellBtn = document.getElementById('btn-bell');
const bellSound = new Audio('bell.mp3');

bellBtn.addEventListener('click', function() {
    bellSound.volume = volumeSlider.value;
    bellSound.currentTime = 0;
    bellSound.play();
});


const boingBtn = document.getElementById('btn-boing');
const boingSound = new Audio('boing.mp3');

boingBtn.addEventListener('click', function() {
    boingSound.volume = volumeSlider.value;
    boingSound.currentTime = 0;
    boingSound.play();
});
const muteBtn = document.getElementById('btn-mute');
muteBtn.addEventListener('click', function() {
    if (muteBtn.textContent === '🔇 Mute')  {
        volumeSlider.value = 0;
        muteBtn.textContent = '🔊 Unmute';
    } else {
        volumeSlider.value = 0.5;
        muteBtn.textContent = '🔇 Mute';
    }
});