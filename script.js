/* ── frame sequence + zoom ── */
const scrollImage = document.getElementById("scrollImage");
const frames = [
    "img/frame1.png",
    "img/frame2.png",
    "img/frame3.png",
    "img/frame4.png",
    "img/frame5.png",
    "img/frame6.png",
    "img/frame7.png",
    "img/frame8.png",
    "img/frame9.png",
];

// set frame pertama langsung
scrollImage.src = frames[0];

// preload semua frame
frames.forEach(src => { const img = new Image(); img.src = src; });

const scrollSection = document.querySelector(".scroll-animation");

window.addEventListener("scroll", () => {
    const scrollY   = window.scrollY;
    const secTop    = scrollSection.offsetTop;
    const secHeight = scrollSection.offsetHeight - window.innerHeight;
    const rawProgress = (scrollY - secTop) / secHeight;
    const progress  = Math.max(0, Math.min(1, rawProgress));

    const frameIndex = Math.min(frames.length - 1, Math.floor(progress * frames.length));
    scrollImage.src = frames[frameIndex];

    // zoom halus max 1.3x
    const imgScale = 1 + progress * 0.3;
    scrollImage.style.transform = `scale(${imgScale})`;
}, { passive: true });

/* ── carousel purpose (mobile only) ── */
const track  = document.getElementById("programTrack");
const dotsEl = document.getElementById("carouselDots");
const cards  = track ? Array.from(track.children) : [];
let current  = 0;

function isMobile() { return window.innerWidth <= 768; }

function buildDots() {
    dotsEl.innerHTML = "";
    cards.forEach((_, i) => {
        const dot = document.createElement("span");
        if (i === current) dot.classList.add("active");
        dot.addEventListener("click", () => goTo(i));
        dotsEl.appendChild(dot);
    });
}

function goTo(index) {
    current = index;
    cards.forEach((c, i) => c.classList.toggle("active", i === index));

    // geser track: card aktif di tengah
    const cardW  = cards[0].offsetWidth + 16; // 16 = gap
    const offset = index * cardW - (track.offsetWidth / 2 - cards[0].offsetWidth / 2);
    track.style.transform = `translateX(${-offset}px)`;

    Array.from(dotsEl.children).forEach((d, i) => d.classList.toggle("active", i === index));
}

function initCarousel() {
    if (!isMobile() || cards.length === 0) return;
    buildDots();
    goTo(0);
}

// swipe touch support
let touchStartX = 0;
if (track) {
    track.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", e => {
        if (!isMobile()) return;
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            if (diff > 0 && current < cards.length - 1) goTo(current + 1);
            if (diff < 0 && current > 0) goTo(current - 1);
        }
    });
}

window.addEventListener("resize", () => {
    if (isMobile()) initCarousel();
    else {
        track.style.transform = "";
        cards.forEach(c => c.classList.remove("active"));
        dotsEl.innerHTML = "";
    }
});

initCarousel();

/* ── menuhp ── */
const hamburger = document.getElementById("hamburger");
const menuhp    = document.getElementById("menuhp");

hamburger.addEventListener("click", () => {
    menuhp.classList.toggle("show");
});

/* ── flip card (mobile) ── */
const flipCard = document.getElementById("flipCard");
if (flipCard) {
    flipCard.addEventListener("click", () => {
        flipCard.classList.toggle("flipped");
    });
}

/* ── code rain — contact section (right to left) ── */
window.addEventListener("load", function () {
    const canvas  = document.getElementById("codeCanvas");
    if (!canvas) return;

    const ctx     = canvas.getContext("2d");
    const section = document.querySelector(".contact");

    const snippets = [
        'const build = () => indonesia.future(indonesi emass);',
        'function innovate(berkarya) { return idea * 19; }',
        'import { creativity } from "berkarya";',
        'git commit -m "untuk indonesia emas"',
        'npm run berkarya --watch',
        'class Inovasi extends Bangsa {indonesia emas}',
        'let semangat = Infinity;',
        'console.log("Berkarya Untuk Indonesia");',
        'export default { kolaborasi: true };',
        'while (berjuang) { terus(BOBO MANIESS); }',
        'const dampak = kreativitas + teknologi= kecerdasan ()BIG BRAIN);',
        '.hero { color: #bbf77f; font-weight: 700; }',
        'SELECT * FROM generasi WHERE is > 19jt;',
        'pip install kecerdasan dan kreatifitas',
        'docker run --name indonesia berkarya:latest',
        'async function masa_depan(cerah bismillah) { await kerja(); }',
        'return { status: "bismillah berhasil" };',
        'interface Karya { amar: string; 3: number; }',
        'const pray = () => Allah maha penyayang);',
        'apt-get install semangat para pencari rupiah',
        'for (let i = 0; i < masa_depan; i++) { bangun(yang cerah banget); }',
        'git push origin main --force-with-lease',
        'const semoga kita masuk ptn();',
        'my dear felove',
        'nano /dah lulus ;saatnya cari kerja()',
        'main () => gabisa main harus kerja=',
        'let = pray (kepada tuhan yang maha esa);',
        'let me know - const bum tkj dah^'

    ];

    const FONT_SIZE = 12;
    const LINE_H    = 26;
    let streams     = [];
    let animId;

    function resize() {
        canvas.width  = section.offsetWidth;
        canvas.height = section.offsetHeight;
        if (canvas.height === 0) canvas.height = section.getBoundingClientRect().height;
        initStreams();
    }

    function initStreams() {
        streams = [];
        const rows = Math.max(1, Math.floor(canvas.height / LINE_H));
        for (let r = 0; r < rows; r++) {
            streams.push(createStream(r, true));
        }
    }

    function createStream(row, randomStart) {
        const text   = snippets[Math.floor(Math.random() * snippets.length)];
        const speed  = 0.8 + Math.random() * 1.6;
        const startX = randomStart
            ? canvas.width + Math.random() * (canvas.width + 400)
            : canvas.width + 40;
        return {
            text,
            x: startX,
            y: row * LINE_H + LINE_H,
            speed,
            alpha: 0.25 + Math.random() * 0.45,
            color: Math.random() > 0.5 ? '#bbf77f' : '#4ec9b0',
        };
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = `${FONT_SIZE}px 'Courier New', monospace`;

        streams.forEach((s, i) => {
            ctx.globalAlpha = s.alpha;
            ctx.fillStyle   = s.color;
            ctx.fillText(s.text, s.x, s.y);
            s.x -= s.speed;

            const textW = ctx.measureText(s.text).width;
            if (s.x + textW < 0) {
                streams[i] = createStream(i, false);
            }
        });

        ctx.globalAlpha = 1;
        animId = requestAnimationFrame(draw);
    }

    resize();
    draw();

    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            cancelAnimationFrame(animId);
            resize();
            draw();
        }, 200);
    });
});
