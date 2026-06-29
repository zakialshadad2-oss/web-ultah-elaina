const soal1 = document.getElementById("soal1");
const soal2 = document.getElementById("soal2");
const soal3 = document.getElementById("soal3");
const P = document.getElementById("pindahPage")
const bodyIndex = document.getElementById("bodyIndex")
const tl = document.getElementById("tombol-lagu")
const m = document.getElementById("bgm")
const p = document.getElementById("pesan")
const q = document.getElementById("quizPage")
const i = document.getElementById("indexPage")
const j = document.getElementById("pageUtama")

let musikOn = false
function tombolMusik() {
    if (musikOn) {
        musikOn = false
        tl.innerText = "🎵 Musik Off";
        m.pause()
    } else {
        musikOn = true
        tl.innerText = "🎵 Musik On";
        m.play()
    }
}


function pindahHalaman() {
    if (q) {
        window.location.href = "page/quiz.html";
    } else if (i) {
        window.location.href = "index.html";
    }
}
function pindahHalaman1() {
    window.location.href = "../index.html"
}

function cekJawaban1() {
    const jawaban = document.getElementById("jawaban").value.trim().toLowerCase();

    if (jawaban == "majo no tabitabi" || jawaban == "wandering witch the journey of elaina") {
        soal1.style.display = "none";
        soal2.style.display = "block";
        document.getElementById("pesan").innerText = ""
    } else {
        document.getElementById("pesan").innerText = "Jawaban kamu salah";
        document.getElementById("jawaban").value = "";
    }
}
function cekJawaban2() {
    const jawaban = document.getElementById("jawaban2").value.trim().toLowerCase();

    if (jawaban == "croissant") {
        soal2.style.display = "none";
        soal3.style.display = "block";
        document.getElementById("pesan").innerText = ""
    } else {
        document.getElementById("pesan").innerText = "Jawaban kamu salah!!";
        document.getElementById("jawaban2").value = "";
    }
}

function cekJawaban3() {
    const jawaban = document.getElementById("jawaban3").value.trim().toLowerCase();

    if (jawaban == "jamur") {
        soal3.style.display = "none";
        P.style.display = "block";
        document.getElementById("pesan").innerText = ""
        location.hash = "pindahPage";
    } else {
        document.getElementById("pesan").innerText = "Jawaban kamu salah!!";
        document.getElementById("jawaban2").value = "";
    }
}

window.addEventListener("load", () => {
    if (location.hash == "#pindahPage") {
        soal1.style.display = "none";
        soal2.style.display = "none";
        soal3.style.display = "none";
        P.style.display = "block";
    }
})