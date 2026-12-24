
// ======================================================
// WEBSITE ULANG TAHUN WILDA
// JavaScript
// ======================================================


// --- 1. EFEK HATI & KELOPAK SKY BLUE MELAYANG ---

const floatingContainer = document.getElementById('floating-container');

const symbols = ['💙', '🤍', '☁️', '✨', '🩵'];

function createFloatingItem(isBurst = false) {

    if (!floatingContainer) return;

    const el = document.createElement('div');

    el.classList.add('floating-item');

    el.innerText = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    const size = isBurst
        ? Math.random() * 18 + 16
        : Math.random() * 14 + 12;

    const startLeft = Math.random() * 100;

    const duration = isBurst
        ? Math.random() * 2.5 + 2.5
        : Math.random() * 4 + 4;

    el.style.left = startLeft + 'vw';
    el.style.fontSize = size + 'px';
    el.style.animationDuration = duration + 's';

    floatingContainer.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, duration * 1000);
}


function triggerSkyBurst(count = 28) {

    for (let i = 0; i < count; i++) {

        setTimeout(() => {
            createFloatingItem(true);
        }, i * 80);

    }
}


let ambientInterval;

function startAmbientFloating() {

    if (!ambientInterval) {

        ambientInterval = setInterval(() => {
            createFloatingItem(false);
        }, 1200);

    }
}



// --- 2. BUKA KOTAK HADIAH ---

const openBtn = document.getElementById('open-btn');
const heroScreen = document.getElementById('hero-screen');
const giftBox = document.getElementById('gift-box');

const giftStillCanvas = document.getElementById('gift-still-canvas');
const giftAnimatedGif = document.getElementById('gift-animated-gif');

const gifOriginalSrc = giftAnimatedGif
    ? giftAnimatedGif.getAttribute('src')
    : '';

let isOpeningGift = false;


// Mengatur kondisi awal musik
function initMusicGate() {

    if (!bgMusic) return;

    bgMusic.autoplay = false;
    bgMusic.pause();
    bgMusic.currentTime = 0;
    bgMusic.volume = 0;

    updateMusicUI(false);
}


window.addEventListener('DOMContentLoaded', () => {

    initMusicGate();

    checkScrollSections();

});


function unlockPageScroll() {

    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

}


function lockPageScroll() {

    document.body.style.overflow = 'hidden';

}


if (heroScreen && !heroScreen.classList.contains('hidden')) {

    lockPageScroll();

}


// Membekukan frame pertama GIF
function freezeGiftFirstFrame() {

    if (!giftStillCanvas || !giftAnimatedGif) return;

    const w = giftAnimatedGif.naturalWidth;
    const h = giftAnimatedGif.naturalHeight;

    if (!w || !h) return;

    giftStillCanvas.width = w;
    giftStillCanvas.height = h;

    const ctx = giftStillCanvas.getContext('2d');

    if (!ctx) return;

    try {

        ctx.clearRect(0, 0, w, h);

        ctx.drawImage(giftAnimatedGif, 0, 0, w, h);

    } catch {

        giftStillCanvas.style.display = 'none';

    }

}


if (giftAnimatedGif) {

    if (giftAnimatedGif.complete) {

        freezeGiftFirstFrame();

    } else {

        giftAnimatedGif.addEventListener(
            'load',
            freezeGiftFirstFrame,
            { once: true }
        );

    }

}


// Event ketika kotak hadiah diklik
if (openBtn) {

    openBtn.addEventListener('click', () => {

        if (isOpeningGift) return;

        isOpeningGift = true;

        // MEMULAI MUSIK SAAT KOTAK HADIAH DIKLIK
        playMusicWithFade();


        // Efek animasi kado
        openBtn.classList.add('opening');

        if (giftBox) {
            giftBox.classList.add('opening');
        }


        // Efek hati dan kelopak
        triggerSkyBurst(48);

        startAmbientFloating();


        // Membuka halaman utama
        setTimeout(() => {

            if (heroScreen) {
                heroScreen.classList.add('hidden');
            }

            unlockPageScroll();

            checkScrollSections();

            triggerSkyBurst(28);

        }, 1050);

    });

}



// --- 3. EFEK KETIKAN SURAT CINTA ---

const loveLetter = `Haloww Boruu ...

Cieee Wilda Ulang Tahun Hari Ini Yaaa, Sebelumnya Abang Mau Ucapin Selamat Ulang Tahun Ya Wilda Yang Ke 21 Tahun.
Semoga di Usia Yang Baru Ini Wilda Sehat Selalu,Makin Bahagia,Makin Semangat Lagi Ngejalanin Kuliah Nya,Dan Apa Yang Menjadi Keinginan Wilda Dapat Tercapai Semuanya.
Selain Semua Doa Baik Tadi, Ada Beberapa Hal Yang Abang Sampaikan Buat Wilda.
Abang Harap Wilda Selalu Ingat Kalo Wilda Nggak Akan Pernah Sendirian. Kapan Pun Dan Dimana Pun, Kalau Wilda Butuh Untuk Tempat Bercerita Dikalau Wilda Sedang Senang,Sedih,Kecewa,Bahagia Atau Tempat Untuk Bersandar, Abang Selalu Ada Buat Wilda Dari Awal Hingga Sekarang Abang Selalu Ngomong Gitu Sama Wilda.
Jangan Pernah Merasa Harus Menghadapi Semuanya Sendirian, Karena Abang Selalu Siap Menemani Dan Mendukung Wilda.
Jujur, Abang Beruntung Bisa Mengenal Seseorang Seperti Wilda. Yang Mana Dipertemukan Di Kegiatan UKM Cup Tempo Lalu.
Harapan Abang Apa Yang Sudah Kita Jalanin Skrg Bisa Terus Berlanjut Sampai Waktu Yang Tidak Ada Batasnya.
Abang Ingin Terus Ada Di Setiap Proses Nya Wilda, Menemani Setiap Langkah" Yang Bakal Wilda Lalui, Turut Bahagia Atas Pencapaian Wilda, Dan Tetap Berada Di Samping Wilda Ketika Keadaan Sedang Ga Baik" Saja.
Abang Mau Menjadi Orang Yang Selalu Siap Menjaga, Melindungi, Dan Menjadi Garda Terdepan Buat Wilda.
Kalau Suatu Saat Dunia Terasa Berat Sama Wilda, Jangan Pernah Ragu Untuk Bersandar Ke Abang Ya Boru...
Dan Jangan Pernah Berpikir Kalau Wilda Tuh Nyusahin,Ngerepotin Abang, Karna Abang Hadir Disini Untuk Wilda.
Sekali Lagi, Selamat Ulang Tahun Yaa Boru, Jangan Pernah Merasa Kurang Berharga, Karena Wilda Punya Tempat Tersendiri Di Hati Orang" Yang Menyayangimu Termasuk Abang.
Always Be Happy And Just Be Yourself, No Matter What People Say About You. For Me You Are The Best Boru.
Mungkin Itu Aja Pesan Abang Buat Wilda, Smoga Wilda Happy Yaa...  `;



let typewriterTimer = null;
let hasFinishedTyping = false;

function startTypewriter() {

    const typewriterText = document.getElementById('typewriter-text');

    const typewriterCursor = document.getElementById('typewriter-cursor');

    const letterSignature = document.getElementById('letter-signature');

    const letterModalCard = document.querySelector('.letter-modal-card');

    if (!typewriterText) return;

    // Kursor lama tidak digunakan lagi
    if (typewriterCursor) {
        typewriterCursor.style.display = 'none';
    }

    // Jika surat sudah selesai diketik sebelumnya
    if (hasFinishedTyping) {

        typewriterText.textContent = loveLetter;

        typewriterText.classList.remove('typing');

        if (letterSignature) {
            letterSignature.classList.add('show');
        }

        return;
    }

    // Hentikan proses ketik sebelumnya
    clearTimeout(typewriterTimer);

    // Kosongkan teks
    typewriterText.textContent = '';

    // Aktifkan kursor baru yang mengikuti teks
    typewriterText.classList.add('typing');

    if (letterSignature) {
        letterSignature.classList.remove('show');
    }

    let charIndex = 0;

    function typeNextChar() {

        if (charIndex < loveLetter.length) {

            const currentChar = loveLetter.charAt(charIndex);

            // Tambahkan satu karakter
            typewriterText.textContent += currentChar;

            charIndex++;

            // Kecepatan mengetik
            let delay = 15;

            // Jeda lebih lama ketika pindah baris
            if (currentChar === '\n') {
                delay = 200;
            }

            // Jeda kecil setelah tanda baca
            else if (['.', ',', '?', '!'].includes(currentChar)) {
                delay = 150;
            }

            // Pastikan area surat mengikuti pertambahan teks
            if (letterModalCard) {
                letterModalCard.scrollTop = letterModalCard.scrollHeight;
            }

            typewriterTimer = setTimeout(typeNextChar, delay);

        } else {

            // Pengetikan selesai
            hasFinishedTyping = true;

            typewriterText.classList.remove('typing');

            if (letterSignature) {
                letterSignature.classList.add('show');
            }

        }

    }

    // Mulai mengetik
    typeNextChar();

}



// --- 4. REVEAL SECTION SAAT SCROLL ---

const sections = document.querySelectorAll('section');


function checkScrollSections() {

    const triggerBottom = window.innerHeight * 0.88;

    sections.forEach(sec => {

        const top = sec.getBoundingClientRect().top;

        if (top < triggerBottom) {
            sec.classList.add('visible');
        }

    });

}


window.addEventListener('scroll', checkScrollSections);

window.addEventListener('DOMContentLoaded', checkScrollSections);



// --- 5. KARTU ALASAN BERSYUKUR INTERAKTIF ---

function revealReason(card) {

    card.classList.toggle('opened');

    if (card.classList.contains('opened')) {
        triggerSkyBurst(6);
    }

}



// --- 6. TOMBOL INTERAKTIF LUCU DI AKHIR ---

const yesBtn = document.getElementById('yes-btn');

const shyBtn = document.getElementById('shy-btn');

const sweetResponse = document.getElementById('sweet-response');


const shyMessages = [

    'Yakin nih?',

    'Coba pikir lagi deh 🥺',

    'Tombol biru di sebelah lebih lucu lho',

    'Masa nggak mau sih?',

    'Klik "Mau Banget" aja yuk! 💙'

];


let shyCount = 0;


if (shyBtn && yesBtn) {

    shyBtn.addEventListener('click', () => {

        shyBtn.textContent = shyMessages[
            shyCount % shyMessages.length
        ];

        shyCount++;

        const newScale = 1 + Math.min(shyCount * 0.08, 0.35);

        yesBtn.style.transform = `scale(${newScale})`;

    });

}


if (yesBtn) {

    yesBtn.addEventListener('click', () => {

        const questionBox = yesBtn.closest('.question-box');

        if (questionBox) {
            questionBox.classList.add('answered');
        }


        if (sweetResponse) {

            sweetResponse.style.display = 'block';

            sweetResponse.classList.add('show');

        }


        yesBtn.style.display = 'none';

        if (shyBtn) {
            shyBtn.style.display = 'none';
        }


        triggerSkyBurst(85);

        setTimeout(() => triggerSkyBurst(45), 650);

        setTimeout(() => triggerSkyBurst(30), 1400);

    });

}



// --- 7. MUSIK LATAR & TOMBOL KONTROL ---

const bgMusic = document.getElementById('bg-music');

const musicToggle = document.getElementById('music-toggle');

const musicIcon = document.getElementById('music-icon');

const musicLabel = document.getElementById('music-label');


let isMusicPlaying = false;

let fadeInterval = null;


// Mengatur tampilan tombol musik
function updateMusicUI(playing) {

    isMusicPlaying = playing;

    if (!musicToggle || !musicIcon || !musicLabel) return;

    musicToggle.classList.toggle('playing', playing);

    musicIcon.textContent = playing ? '🎶' : '🎵';

    musicLabel.textContent = playing ? 'Jeda' : 'Musik';

}


// Efek volume perlahan membesar
function fadeVolumeTo(targetVolume, duration = 2000) {

    if (!bgMusic) return;

    clearInterval(fadeInterval);

    const startVolume = bgMusic.volume;

    const steps = 40;

    const stepTime = duration / steps;

    const delta = (targetVolume - startVolume) / steps;

    let currentStep = 0;


    fadeInterval = setInterval(() => {

        currentStep++;

        bgMusic.volume = Math.max(
            0,
            Math.min(1, startVolume + delta * currentStep)
        );


        if (currentStep >= steps) {

            clearInterval(fadeInterval);

            fadeInterval = null;

        }

    }, stepTime);

}


// Memulai musik
async function playMusicWithFade() {

    if (!bgMusic) {

        console.error('Elemen audio bg-music tidak ditemukan!');

        return;

    }


    try {

        // Jika musik sudah berjalan, jangan mulai ulang
        if (!bgMusic.paused) {

            updateMusicUI(true);

            return;

        }


        clearInterval(fadeInterval);

        bgMusic.volume = 0;

        bgMusic.currentTime = 0;


        // Memulai audio
        await bgMusic.play();


        console.log('Musik berhasil diputar!');

        updateMusicUI(true);


        // Volume meningkat perlahan
        fadeVolumeTo(0.45, 2000);


    } catch (error) {

        console.error('Musik gagal diputar:', error);

        console.error(
            'Sumber audio:',
            bgMusic.currentSrc || 'File belum ditemukan'
        );

        updateMusicUI(false);

    }

}


// Menghentikan musik
function pauseMusic() {

    if (!bgMusic) return;

    clearInterval(fadeInterval);

    fadeInterval = null;

    bgMusic.pause();

    updateMusicUI(false);

}


// Tombol kontrol musik manual
if (musicToggle) {

    musicToggle.addEventListener('click', () => {

        if (bgMusic && !bgMusic.paused) {

            pauseMusic();

        } else {

            playMusicWithFade();

        }

    });

}


// Kondisi awal audio
if (bgMusic) {

    bgMusic.autoplay = false;

    bgMusic.pause();

    bgMusic.volume = 0;


    // Memeriksa jika file musik gagal dimuat
    bgMusic.addEventListener('error', () => {

        console.error(
            'File musik gagal dimuat. Periksa nama dan lokasi musik3.mp3.',
            bgMusic.error
        );

    });

}



// --- 8. MODAL SURAT SAAT BUNGA DIKLIK ---

const bouquetTrigger = document.getElementById('bouquet-trigger');

const letterModal = document.getElementById('letter-modal');

const letterModalBackdrop = document.getElementById('letter-modal-backdrop');

const letterCloseBtn = document.getElementById('letter-close-btn');

const bouquetHint = document.getElementById('bouquet-hint');



function openBouquetLetter() {

    if (!letterModal) return;

    letterModal.classList.add('open');

    letterModal.setAttribute('aria-hidden', 'false');

    document.body.classList.add('modal-open');


    if (bouquetHint) {

        bouquetHint.textContent = 'isi yang tulus dari hati abang buat wilda, semoga suka 💙';

    }


    triggerSkyBurst(14);

    startTypewriter();

}



function closeBouquetLetter() {

    if (!letterModal) return;

    letterModal.classList.remove('open');

    letterModal.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('modal-open');

}



if (bouquetTrigger) {

    bouquetTrigger.addEventListener('click', openBouquetLetter);


    bouquetTrigger.addEventListener('keydown', (e) => {

        if (e.key === 'Enter' || e.key === ' ') {

            e.preventDefault();

            openBouquetLetter();

        }

    });

}



if (letterCloseBtn) {

    letterCloseBtn.addEventListener('click', closeBouquetLetter);

}


if (letterModalBackdrop) {

    letterModalBackdrop.addEventListener('click', closeBouquetLetter);

}


document.addEventListener('keydown', (e) => {

    if (e.key === 'Escape' && letterModal?.classList.contains('open')) {

        closeBouquetLetter();

    }

});



// Fallback error gambar buket
function handleBouquetError(imgEl) {

    imgEl.style.display = 'none';

    const fallback = document.getElementById('bouquet-fallback');

    if (fallback) {

        fallback.hidden = false;

    }

}
