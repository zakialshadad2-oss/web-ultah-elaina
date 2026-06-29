const btn = document.getElementById("btn")
const btn2 = document.getElementById("btn2")
const btnPesan = document.getElementById("btnPesan")
const intro = document.getElementById("awal")
const bgm = document.getElementById("bgm")
const tdisplay = document.getElementById("main")
const g = document.getElementById("gallery")
const title = document.getElementById("title")
const h = document.getElementById("btnHome")
const tl = document.getElementById("tombol-lagu")
const l = document.getElementById("lagu")

let musikOn = false
function tombolMusik() {
    if (musikOn) {
        musikOn = false
        tl.innerText = "🎵 Musik Off";
        bgm.pause()
    } else {
        musikOn = true
        tl.innerText = "🎵 Musik On";
        bgm.play()
    }
}

btn.onclick = () => {
    intro.style.display = "none";
    tdisplay.style.display = "block";
    location.hash = "pesan"
};

btn2.onclick = () => {
    tdisplay.style.display = "none";
    g.style.display = "block";
    location.hash = "gallery";
}

btnPesan.onclick = () => {
    g.style.display = "none";
    tdisplay.style.display = "block";
    location.hash = "pesan"
}

h.onclick = () => {
    g.style.display = "none";
    tdisplay.style.display = "block";
    location.hash = "pesan"
}

window.addEventListener("load", () => {
    if (location.hash == "#gallery") {
        intro.style.display = "none";
        tdisplay.style.display = "none";
        g.style.display = "block";
    } else if (location.hash == "#pesan") {
        intro.style.display = "none";
        g.style.display = "none";
        tdisplay.style.display = "block";
    }
});
        
for (let i = 1; i <= 186; i++) {
    let img = document.createElement("img");
    img.src = "../assets/Gallery/foto (" + i + ").jpg";
            
    document.getElementById("foto").appendChild(img);
}