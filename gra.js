// --- MAPA I USTAWIENIA ---
// 1 = mur, 0 = puste pole, 2 = skarb, 3 = pułapka
let map = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 3, 1, 0, 0, 0, 0, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

let tileSize = 50;
let player = { x: 1, y: 1 };
let statusEl;

function setup() {
    let canvas = createCanvas(map[0].length * tileSize, map.length * tileSize);
    canvas.parent('game-container');
    statusEl = document.getElementById('status');
}

function draw() {
    background(44, 62, 80);
    rysujLabirynt();
    rysujGracza();
}

function keyPressed() {
    let nextX = player.x;
    let nextY = player.y;

    if (keyCode === LEFT_ARROW)  nextX--;
    if (keyCode === RIGHT_ARROW) nextX++;
    if (keyCode === UP_ARROW)    nextY--;
    if (keyCode === DOWN_ARROW)  nextY++;

    if (nextY >= 0 && nextY < map.length && nextX >= 0 && nextX < map[0].length) {
        let pole = map[nextY][nextX];

        if (pole !== 1) { 
            player.x = nextX;
            player.y = nextY;

            if (pole === 2) {
                statusEl.innerText = "Znalazłaś SKARB! 💰";
                map[nextY][nextX] = 0;
            } 
            else if (pole === 3) {
                statusEl.innerText = "AŁA! Pułapka! 💀 Wracasz na start.";
                player.x = 1;
                player.y = 1;
            }
        }
    }
}

function rysujLabirynt() {
    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            let pole = map[y][x];
            if (pole === 1) fill(52, 73, 94);
            else if (pole === 2) fill(241, 196, 15);
            else if (pole === 3) fill(231, 76, 60);
            else fill(236, 240, 241);
            stroke(189, 195, 199);
            rect(x * tileSize, y * tileSize, tileSize, tileSize, 5);
        }
    }
}

function rysujGracza() {
    fill(52, 152, 219);
    noStroke();
    ellipse(player.x * tileSize + tileSize/2, player.y * tileSize + tileSize/2, tileSize * 0.7);
}