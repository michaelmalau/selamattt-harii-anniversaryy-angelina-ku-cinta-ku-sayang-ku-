// ====================================================
// 1. TANGGAL JADIAN KAMU (19 Juni 2025 jam 17:00:00)
// ====================================================
const targetDate = new Date("2025-06-19T00:00:00").getTime();

function startLoveCounter() {
    const now = new Date().getTime();
    const duration = now - targetDate; // Menghitung maju sejak hari jadian

    // Logika hitung Matematika Waktu
    const days = Math.floor(duration / (1000 * 60 * 60 * 24));
    const hours = Math.floor((duration % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((duration % (1000 * 60)) / 1000);

    // Kirim angka ke dokumen HTML
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
}

// Jalankan fungsi setiap 1 detik sekali
setInterval(startLoveCounter, 1000);


// ====================================================
// 2. LOGIKA KLIK TOMBOL BUKA SURAT
// ====================================================
const btnToggle = document.getElementById("btn-toggle");
const loveLetter = document.getElementById("love-letter");

btnToggle.addEventListener("click", () => {
    loveLetter.classList.toggle("open");
    
    if (loveLetter.classList.contains("open")) {
        btnToggle.innerText = "Tutup Suratnya 🎀";
        btnToggle.style.background = "linear-gradient(45deg, #ff9234, #ff55bb)";
    } else {
        btnToggle.innerText = "Klik Aku Dong! 💌";
        btnToggle.style.background = "linear-gradient(45deg, #ff55bb, #ff79c6)";
    }
});


// ====================================================
// 3. EFEK HUJAN ELEMEN LUCU (HATI, BINTANG, AWAN)
// ====================================================
const decorContainer = document.getElementById("decorations");
const cuteItems = ["❤️", "✨", "🌸", "🧸", "⭐", "💫"];

function dropCuteItems() {
    const element = document.createElement("div");
    element.classList.add("item-fly");
    
    // Pilih item acak dari daftar di atas
    element.innerHTML = cuteItems[Math.floor(Math.random() * cuteItems.length)];
    
    // Atur posisi horizontal acak & ukuran font acak
    element.style.left = Math.random() * 100 + "vw";
    element.style.fontSize = Math.random() * (1.8 - 0.8) + 0.8 + "rem";
    
    // Kecepatan terbang acak antara 4 sampai 8 detik
    element.style.animationDuration = Math.random() * 4 + 4 + "s";
    
    decorContainer.appendChild(element);

    // Hapus element dari RAM setelah animasi selesai biar komputer tidak lemot
    setTimeout(() => {
        element.remove();
    }, 8000);
}

// Bikin benda lucu terbang baru setiap 400 milidetik
setInterval(dropCuteItems, 400);
