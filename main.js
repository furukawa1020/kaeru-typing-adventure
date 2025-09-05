// カエルの鳴き声ファイルのパス（同じフォルダにkaeru.mp3を置いてください）
const kaeruSound = new Audio('kaeru.mp3');

const typingBox = document.getElementById('typingBox');

// 入力のたびに音を鳴らす
typingBox.addEventListener('input', () => {
    // 毎回最初から再生する
    kaeruSound.currentTime = 0;
    kaeruSound.play();
});
