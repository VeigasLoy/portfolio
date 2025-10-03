// Create a Pixi Application
const app = new PIXI.Application({
    width: 800,
    height: 600,
    backgroundColor: 0x1099bb,
});
document.body.appendChild(app.view);

// Assets
const assets = [
    { alias: 'player', src: 'player_sheet.png' },
    { alias: 'floor', src: 'floor.png' },
    { alias: 'wall', src: 'wall.png' },
    { alias: 'desk', src: 'desk.png' },
    { alias: 'computer', src: 'computer.png' },
    { alias: 'plant', src: 'plant.png' },
];

// Map data (0=floor, 1=wall, 2=desk, 3=computer, 4=plant)
const map = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 2, 3, 2, 0, 0, 2, 3, 2, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 2, 3, 2, 0, 0, 2, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

const TILE_SIZE = 32;

// Load assets
PIXI.Assets.load(assets).then(() => {
    // Render the map
    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            // Always draw floor tile first
            const floorSprite = new PIXI.Sprite(PIXI.Assets.get('floor'));
            floorSprite.x = x * TILE_SIZE;
            floorSprite.y = y * TILE_SIZE;
            floorSprite.width = TILE_SIZE;
            floorSprite.height = TILE_SIZE;
            app.stage.addChild(floorSprite);

            const tileType = map[y][x];
            let tileSprite;

            if (tileType > 0) {
                const alias = ['wall', 'desk', 'computer', 'plant'][tileType - 1];
                tileSprite = new PIXI.Sprite(PIXI.Assets.get(alias));
                tileSprite.x = x * TILE_SIZE;
                tileSprite.y = y * TILE_SIZE;
                tileSprite.width = TILE_SIZE;
                tileSprite.height = TILE_SIZE;
                app.stage.addChild(tileSprite);
            }
        }
    }

    // Create animation textures from the spritesheet
    const textures = [];
    for (let i = 0; i < 4; i++) {
        textures.push(new PIXI.Texture(
            PIXI.Assets.get('player'),
            new PIXI.Rectangle(i * TILE_SIZE, 0, TILE_SIZE, TILE_SIZE)
        ));
    }

    // Create the player sprite
    const player = new PIXI.Sprite(textures[0]);
    player.x = app.screen.width / 2;
    player.y = app.screen.height / 2;
    player.width = TILE_SIZE;
    player.height = TILE_SIZE;
    player.anchor.set(0.5);
    app.stage.addChild(player);

    // Add a text object for messages
    const message = new PIXI.Text('', {
        fontFamily: 'Arial',
        fontSize: 24,
        fill: 0xffffff,
        align: 'center',
    });
    message.anchor.set(0.5);
    message.x = app.screen.width / 2;
    message.y = 50;
    app.stage.addChild(message);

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
        const speed = 4 * delta;

        let dx = 0;
        let dy = 0;

        if (keys.w || keys.ArrowUp) {
            dy -= 1;
            player.texture = textures[1]; // Up
        }
        if (keys.s || keys.ArrowDown) {
            dy += 1;
            player.texture = textures[0]; // Down
        }
        if (keys.a || keys.ArrowLeft) {
            dx -= 1;
            player.texture = textures[2]; // Left
        }
        if (keys.d || keys.ArrowRight) {
            dx += 1;
            player.texture = textures[3]; // Right
        }

        // Normalize diagonal movement
        if (dx !== 0 && dy !== 0) {
            const length = Math.sqrt(dx * dx + dy * dy);
            dx /= length;
            dy /= length;
        }

        const newX = player.x + dx * speed;
        const newY = player.y + dy * speed;

        // Collision detection
        const playerTileX = Math.floor(newX / TILE_SIZE);
        const playerTileY = Math.floor(newY / TILE_SIZE);

        if (map[playerTileY] && map[playerTileY][playerTileX] === 0) {
            player.x = newX;
            player.y = newY;
        }

// Interactivity check
const playerTileX = Math.floor(player.x / TILE_SIZE);
const playerTileY = Math.floor(player.y / TILE_SIZE);
let facingTileX = playerTileX;
let facingTileY = playerTileY;

if (player.texture === textures[0]) facingTileY++; // Down
if (player.texture === textures[1]) facingTileY--; // Up
if (player.texture === textures[2]) facingTileX--; // Left
if (player.texture === textures[3]) facingTileX++; // Right

const facingTile = map[facingTileY] ? map[facingTileY][facingTileX] : -1;

if (facingTile === 3) { // Computer
    message.text = 'A powerful-looking computer. Maybe I can get some work done.';
} else if (facingTile === 4) { // Plant
    message.text = 'A nice plant. It brightens up the office.';
} else {
    message.text = '';
}

    // Center the camera on the player
    app.stage.x = app.screen.width / 2 - player.x;
    app.stage.y = app.screen.height / 2 - player.y;
    });
});