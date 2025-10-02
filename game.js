// Create a Pixi Application
const app = new PIXI.Application({
    width: 800,
    height: 600,
    backgroundColor: 0x1099bb,
});
document.body.appendChild(app.view);

// Assets
const assets = [
    { alias: 'player', src: 'player.png' },
    { alias: 'grass', src: 'grass.png' },
    { alias: 'wall', src: 'wall.png' }
];

// Map data (0 = grass, 1 = wall)
const map = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

const TILE_SIZE = 64; // Adjusted for a larger map view

// Load assets
PIXI.Assets.load(assets).then(() => {
    // Render the map
    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            const tileType = map[y][x];
            const tileSprite = new PIXI.Sprite(PIXI.Assets.get(tileType === 0 ? 'grass' : 'wall'));
            tileSprite.x = x * TILE_SIZE;
            tileSprite.y = y * TILE_SIZE;
            tileSprite.width = TILE_SIZE;
            tileSprite.height = TILE_SIZE;
            app.stage.addChild(tileSprite);
        }
    }

    // Create the player sprite
    const player = new PIXI.Sprite(PIXI.Assets.get('player'));
    player.x = app.screen.width / 2;
    player.y = app.screen.height / 2;
    player.width = TILE_SIZE / 2;
    player.height = TILE_SIZE / 2;
    player.anchor.set(0.5);
    app.stage.addChild(player);

    // Keyboard state
    const keys = {
        w: false, a: false, s: false, d: false,
        ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false
    };

    // Keyboard event listeners
    window.addEventListener('keydown', (e) => {
        if (keys[e.key] !== undefined) {
            keys[e.key] = true;
        }
    });

    window.addEventListener('keyup', (e) => {
        if (keys[e.key] !== undefined) {
            keys[e.key] = false;
        }
    });

    // Game loop
    app.ticker.add((delta) => {
        const speed = 5 * delta;

        let dx = 0;
        let dy = 0;

        if (keys.w || keys.ArrowUp) {
            dy -= 1;
        }
        if (keys.s || keys.ArrowDown) {
            dy += 1;
        }
        if (keys.a || keys.ArrowLeft) {
            dx -= 1;
        }
        if (keys.d || keys.ArrowRight) {
            dx += 1;
        }

        // Normalize diagonal movement
        if (dx !== 0 && dy !== 0) {
            const length = Math.sqrt(dx * dx + dy * dy);
            dx /= length;
            dy /= length;
        }

        player.x += dx * speed;
        player.y += dy * speed;
    });
});