const heart = document.getElementById("heart");

const name = "Go Eat";
const totalPoints = 180;

let current = 0;
let points = [];

function getCenter(){
    return {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2
    };
}

function getPulse(){
    return 1 + Math.pow(Math.sin(Date.now() * 0.005), 6) * 0.08;
}

function drawHeart(){

    const {x: cx, y: cy} = getCenter();

    if(current >= totalPoints){


    current = 0;


    heart.innerHTML = "";
    points = [];

    return;
}

    const t = (Math.PI * 2 * current) / totalPoints;

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    const span = document.createElement("span");
    span.className = "name";
    span.textContent = name;

    const px = x * 18;
    const py = y * 18;

    span.dataset.x = px;
    span.dataset.y = py;

    span.style.left = `${cx + px}px`;
    span.style.top  = `${cy - py}px`;

    heart.appendChild(span);
    points.push(span);

    current++;
}

setInterval(drawHeart, 60);

function beat(){
    const {x: cx, y: cy} = getCenter();
    const pulse = getPulse();

    points.forEach(span => {
        const x = parseFloat(span.dataset.x);
        const y = parseFloat(span.dataset.y);

        span.style.left = `${cx + x * pulse}px`;
        span.style.top  = `${cy - y * pulse}px`;
    });

    requestAnimationFrame(beat);
}

beat();

const canvas = document.getElementById("ecg");
const ctx = canvas.getContext("2d");

function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let offset = 0;

function drawECG(){

 
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#000000";

    ctx.beginPath();

    const mid = canvas.height / 2;
    ctx.moveTo(0, mid);

    for(let x = 0; x < canvas.width; x++){

        let t = (x + offset) * 0.02;

        // ECG wave
        let y =
            Math.sin(t) * 6 +
            Math.max(0, Math.sin(t * 3)) * 50;

        ctx.lineTo(x, mid - y);
    }

    ctx.stroke();

    offset += 5;

    requestAnimationFrame(drawECG);
}

drawECG();

const dark = document.getElementById("darkPulse");

function breatheDark(){

    const t = (Math.sin(Date.now() * 0.002) + 1) / 2;

  
    const alpha = 0.6 + t * 0.4;

    dark.style.background = `rgba(0,0,0,${alpha})`;

    requestAnimationFrame(breatheDark);
}

breatheDark();