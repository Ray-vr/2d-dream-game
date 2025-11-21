// Get the canvas element and its 2D context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const inventoryDisplay = document.getElementById('inventory-items');

// Player variables
const player = {
    x: 50,
    y: 50,
    width: 30,
    height: 30,
    color: '#0000FF', // Blue block
    speed: 5,
    inventory: []
};

// Item variables
const pickupItem = {
    x: 200,
    y: 200,
    width: 20,
    height: 20,
    color: '#FFD700', // Gold color for pickup item
    name: 'Sword',
    pickedUp: false
};

// Keyboard input tracking
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    w: false,
    s: false,
    a: false,
    d: false,
    e: false // Key for picking up items
};

// Event listeners for key presses and releases
document.addEventListener('keydown', (event) => {
    if (keys[event.key] !== undefined) {
        keys[event.key] = true;
    }
});

document.addEventListener('keyup', (event) => {
    if (keys[event.key] !== undefined) {
        keys[event.key] = false;
    }
});

// Function to check for collision between two rectangles
function isColliding(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// Function to update the game state
function update() {
    // Player movement
    if (keys.ArrowUp || keys.w) {
        player.y -= player.speed;
    }
    if (keys.ArrowDown || keys.s) {
        player.y += player.speed;
    }
    if (keys.ArrowLeft || keys.a) {
        player.x -= player.speed;
    }
    if (keys.ArrowRight || keys.d) {
        player.x += player.speed;
    }

    // Keep player within canvas bounds
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

    // Item pickup logic
    if (!pickupItem.pickedUp && isColliding(player, pickupItem) && keys.e) {
        pickupItem.pickedUp = true;
        player.inventory.push(pickupItem.name);
        updateInventoryDisplay();
    }
}

// Function to draw everything
function draw() {
    // Clear canvas for the next frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw grass (canvas background handles this in CSS)

    // Draw pickup item if not picked up
    if (!pickupItem.pickedUp) {
        ctx.fillStyle = pickupItem.color;
        ctx.fillRect(pickupItem.x, pickupItem.y, pickupItem.width, pickupItem.height);
    }

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw the sword in the player's hands if they have it
    if (player.inventory.includes('Sword')) {
        ctx.fillStyle = '#C0C0C0'; // Silver color for the sword
        // Position the sword relative to the player (a basic rectangle next to the player)
        ctx.fillRect(player.x + player.width, player.y + player.height / 2 - 5, 20, 10);
    }
}

// Function to update the inventory display
function updateInventoryDisplay() {
    inventoryDisplay.textContent = player.inventory.length > 0 ? player.inventory.join(', ') : 'Empty';
}

// Game loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop); // Use requestAnimationFrame for smooth animation
}

// Start the game loop
gameLoop();
