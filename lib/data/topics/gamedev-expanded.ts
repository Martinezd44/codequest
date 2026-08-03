import type { Topic } from '../../types';

export const gamedevTopic: Topic = {
  id: 'gamedev',
  title: 'Game Development',
  description: 'Build 2D games from scratch — master game loops, vectors, physics, collision detection, AI, and ship a real playable game.',
  icon: '🎮',
  color: 'bg-pink-500/10',
  textColor: 'text-pink-400',
  borderColor: 'border-pink-500/30',
  difficulty: 'Intermediate',
  tags: ['JavaScript', 'Canvas API', 'Physics', '2D Games', 'Game AI'],
  lessons: [

    // ── LESSON 1: Game Loop & Frame Updates ──────────────────────────────────
    {
      id: 'game-1',
      title: 'Game Loop & Frame Updates',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Every game — from Pong to Cyberpunk 2077 — runs on a game loop. The loop is the heartbeat of the game: it runs up to 60 times per second, updating game state (physics, AI, input) and then redrawing the screen. The browser\'s requestAnimationFrame() is the standard way to run a game loop in JavaScript — it syncs to the monitor\'s refresh rate and automatically pauses when the tab is hidden.\n\nThe loop has two phases that always run in order: UPDATE (move everything, process input, run AI) and RENDER (clear the screen, draw everything). Separating these cleanly is important — never draw inside update, never move things inside render.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'The complete game loop pattern',
          content: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 800;
canvas.height = 600;

// ── Game State ────────────────────────────────────
const state = {
  player: { x: 100, y: 300, vx: 0, vy: 0, speed: 200, width: 30, height: 30 },
  score: 0,
  running: true,
};

// ── Input: track held keys with a Set ─────────────
const keys = new Set();
window.addEventListener('keydown', e => { keys.add(e.code); e.preventDefault(); });
window.addEventListener('keyup',   e => keys.delete(e.code));

// ── UPDATE: move things, process input ───────────
function update(dt) {
  const { player } = state;
  player.vx = 0; player.vy = 0;

  if (keys.has('ArrowLeft'))  player.vx = -player.speed;
  if (keys.has('ArrowRight')) player.vx =  player.speed;
  if (keys.has('ArrowUp'))    player.vy = -player.speed;
  if (keys.has('ArrowDown'))  player.vy =  player.speed;

  // Multiply by dt — FRAME-RATE INDEPENDENT movement
  player.x += player.vx * dt;
  player.y += player.vy * dt;

  // Keep player on screen
  player.x = Math.max(0, Math.min(canvas.width  - player.width,  player.x));
  player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));
}

// ── RENDER: clear, then draw everything ──────────
function render() {
  ctx.fillStyle = '#0f0f23';
  ctx.fillRect(0, 0, canvas.width, canvas.height);  // clear

  ctx.fillStyle = '#00d2ff';
  ctx.fillRect(state.player.x, state.player.y, state.player.width, state.player.height);

  ctx.fillStyle = 'white';
  ctx.font = '16px monospace';
  ctx.fillText(\`Score: \${state.score}\`, 10, 25);
}

// ── THE GAME LOOP ─────────────────────────────────
let lastTime = 0;
function gameLoop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.1);  // delta time in seconds, capped
  lastTime = timestamp;

  update(dt);
  render();

  if (state.running) requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);`,
        },
        {
          type: 'tip',
          title: 'Delta Time is Non-Negotiable',
          content: 'Without multiplying by dt, your game runs at different speeds on different hardware. At 120fps a player moves twice as fast as at 60fps. Always use position += velocity * dt.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Game loop: Update (input + physics + AI) → Render (clear + draw). Runs up to 60x/second.',
            'requestAnimationFrame syncs to the monitor refresh rate and pauses when the tab is hidden.',
            'Delta time (dt): seconds since last frame. Multiply all velocities/movements by dt.',
            'Input: track held keys with a Set updated in keydown/keyup — check the Set each frame in update().',
            'Always clear the entire canvas at the start of render() or you see trails from previous frames.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-1-ex1',
          type: 'coding',
          title: 'Clamp a Value',
          description: `Write a function clamp(value, min, max) that constrains a value to the range [min, max].

This is used every frame to keep entities within screen boundaries.

Examples:
• clamp(150, 0, 100) → 100
• clamp(-5,  0, 100) → 0
• clamp(50,  0, 100) → 50`,
          starterCode: `function clamp(value, min, max) {
  // Return value, but no lower than min and no higher than max
}`,
          solution: `function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}`,
          testCases: [
            { input: [150, 0, 100], expected: 100 },
            { input: [-5,  0, 100], expected: 0 },
            { input: [50,  0, 100], expected: 50 },
            { input: [100, 0, 100], expected: 100 },
            { input: [0,   0, 100], expected: 0 },
          ],
          hints: ['Math.max(min, value) ensures the result is at least min', 'Wrap that in Math.min(max, ...) to cap at max'],
        },
        {
          id: 'game-1-ex2',
          type: 'coding',
          title: 'Cap Delta Time',
          description: `Write a function capDt(currentMs, lastMs) that returns delta time in seconds, capped at 0.1 seconds.

The cap prevents giant jumps when the tab regains focus after being hidden.

Examples:
• capDt(1100, 1000) → 0.1   (100ms → 0.1s)
• capDt(1050, 1000) → 0.05  (50ms → 0.05s)
• capDt(5000, 1000) → 0.1   (4000ms capped to 0.1s)`,
          starterCode: `function capDt(currentMs, lastMs) {
  // (currentMs - lastMs) / 1000, capped at 0.1
}`,
          solution: `function capDt(currentMs, lastMs) {
  return Math.min((currentMs - lastMs) / 1000, 0.1);
}`,
          testCases: [
            { input: [1100, 1000], expected: 0.1 },
            { input: [1050, 1000], expected: 0.05 },
            { input: [5000, 1000], expected: 0.1 },
            { input: [1020, 1000], expected: 0.02 },
          ],
          hints: ['Divide milliseconds by 1000 to get seconds', 'Math.min(result, 0.1) caps at 0.1'],
        },
      ],
      quiz: [
        {
          question: 'Why must you multiply velocity by delta time (dt) in a game loop?',
          options: [
            'To make objects move faster',
            'To ensure movement speed is the same regardless of frame rate',
            'To prevent entities from going off screen',
            'To save CPU cycles',
          ],
          correct: 1,
          explanation: 'Without dt, a game at 120fps moves objects twice as fast as one at 60fps. Multiplying by dt (seconds since last frame) makes speed frame-rate independent.',
        },
        {
          question: 'What happens if you do NOT clear the canvas at the start of each frame?',
          options: [
            'The game crashes',
            'Moving objects leave trails from every previous frame',
            'Performance doubles',
            'Input stops responding',
          ],
          correct: 1,
          explanation: 'The canvas retains previous drawings. Without clearing each frame, every draw call accumulates — moving objects leave a permanent trail across the screen.',
        },
      ],
    },

    // ── LESSON 2: Coordinates, Vectors & Movement ─────────────────────────────
    {
      id: 'game-2',
      title: 'Coordinates, Vectors & Movement',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'In game development, position is tracked with 2D coordinates (x, y). Unlike a math graph where y points up, the Canvas coordinate system has the origin (0, 0) at the top-left — and y increases DOWNWARD. This means y=100 is below y=0.\n\nA vector is a pair (vx, vy) that encodes direction and magnitude simultaneously. Velocity is a vector: vx=200 means "200 pixels per second to the right". When you move diagonally, a raw vector (1, 1) has length √2 ≈ 1.41 — 41% faster than horizontal. Normalizing makes the length exactly 1 so you can scale by any speed consistently.\n\nLinear interpolation (lerp) smoothly blends between two values — it\'s used for smooth camera follow, UI animation, and easing objects into position.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Vector operations and smooth movement',
          content: `// ── Core vector utilities ────────────────────────
function vecLen(vx, vy)      { return Math.sqrt(vx*vx + vy*vy); }
function vecNorm(vx, vy)     {
  const len = vecLen(vx, vy);
  return len === 0 ? { x: 0, y: 0 } : { x: vx/len, y: vy/len };
}
function vecScale(v, s)      { return { x: v.x * s, y: v.y * s }; }
function vecAdd(a, b)        { return { x: a.x + b.x, y: a.y + b.y }; }
function vecDist(a, b)       { return vecLen(a.x - b.x, a.y - b.y); }

// lerp: blend from a to b by factor t (0 = a, 1 = b)
function lerp(a, b, t) { return a + (b - a) * t; }

// ── Normalized diagonal movement ──────────────────
function getMovementVelocity(keys, speed) {
  let vx = 0, vy = 0;
  if (keys.has('ArrowLeft'))  vx -= 1;
  if (keys.has('ArrowRight')) vx += 1;
  if (keys.has('ArrowUp'))    vy -= 1;
  if (keys.has('ArrowDown'))  vy += 1;

  // Normalize so diagonal movement isn't faster
  const norm = vecNorm(vx, vy);
  return { vx: norm.x * speed, vy: norm.y * speed };
}

// ── Enemy chasing the player ──────────────────────
function chasePlayer(enemy, player, speed, dt) {
  const dx = player.x - enemy.x;
  const dy = player.y - enemy.y;
  const norm = vecNorm(dx, dy);
  enemy.x += norm.x * speed * dt;
  enemy.y += norm.y * speed * dt;
}

// ── Smooth camera follow ──────────────────────────
function updateCamera(camera, target, dt) {
  const smoothing = 5;  // higher = snappier follow
  camera.x = lerp(camera.x, target.x, smoothing * dt);
  camera.y = lerp(camera.y, target.y, smoothing * dt);
}`,
        },
        {
          type: 'tip',
          title: 'Normalize Before Scaling',
          content: 'Always normalize the direction vector first, then multiply by speed. A raw direction vector (1, 1) has length 1.41 — diagonal movement without normalization is 41% faster than cardinal movement.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Canvas origin (0, 0) is top-left. X increases right, Y increases DOWN.',
            'Vector = direction + magnitude. Velocity (vx, vy) = pixels per second in each axis.',
            'Normalize: divide each component by the vector length to get a unit vector (length = 1).',
            'lerp(a, b, t) = a + (b-a)*t — used for smooth camera, easing, blending.',
            'Distance = Math.sqrt(dx*dx + dy*dy) — used for sight radius and proximity checks.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-2-ex1',
          type: 'coding',
          title: 'Vector Magnitude',
          description: `Write a function vecLen(vx, vy) that returns the magnitude (length) of a 2D vector.

Formula: Math.sqrt(vx^2 + vy^2)

Examples:
• vecLen(3, 4)   → 5
• vecLen(0, 10)  → 10
• vecLen(0, 0)   → 0`,
          starterCode: `function vecLen(vx, vy) {
  // Pythagorean theorem
}`,
          solution: `function vecLen(vx, vy) {
  return Math.sqrt(vx * vx + vy * vy);
}`,
          testCases: [
            { input: [3, 4],   expected: 5 },
            { input: [0, 10],  expected: 10 },
            { input: [0, 0],   expected: 0 },
            { input: [5, 12],  expected: 13 },
          ],
          hints: ['Math.sqrt computes the square root', 'Pythagorean theorem: c = sqrt(a^2 + b^2)'],
        },
        {
          id: 'game-2-ex2',
          type: 'coding',
          title: 'Linear Interpolation',
          description: `Write a function lerp(a, b, t) that linearly interpolates between a and b by factor t.

• t=0 returns a, t=1 returns b, t=0.5 returns the midpoint.

Examples:
• lerp(0,   100, 0.5)  → 50
• lerp(0,   100, 0.25) → 25
• lerp(10,  20,  1)    → 20`,
          starterCode: `function lerp(a, b, t) {
  // Return value that is t of the way from a to b
}`,
          solution: `function lerp(a, b, t) {
  return a + (b - a) * t;
}`,
          testCases: [
            { input: [0,   100, 0.5],  expected: 50 },
            { input: [0,   100, 0.25], expected: 25 },
            { input: [10,  20,  1],    expected: 20 },
            { input: [10,  20,  0],    expected: 10 },
          ],
          hints: ['The gap is (b - a)', 'Multiply the gap by t, then add to a'],
        },
      ],
      quiz: [
        {
          question: 'In the Canvas API, what is at position (0, 0)?',
          options: ['Bottom-left corner', 'Center of the canvas', 'Top-left corner', 'Top-right corner'],
          correct: 2,
          explanation: 'Canvas places (0,0) at the top-left. Y increases downward — y=100 is BELOW y=0. This is the opposite of a math coordinate system.',
        },
        {
          question: 'Why normalize a direction vector before using it for movement?',
          options: [
            'To make the vector point upward',
            'So diagonal movement is the same speed as cardinal movement',
            'To convert from degrees to radians',
            'To reduce floating-point errors',
          ],
          correct: 1,
          explanation: 'A diagonal vector (1,1) has length √2 ≈ 1.41, making diagonal movement 41% faster than horizontal. Normalizing sets the length to exactly 1 so any direction moves at the same speed.',
        },
      ],
    },

    // ── LESSON 3: Player Input & Controls ─────────────────────────────────────
    {
      id: 'game-3',
      title: 'Player Input & Controls',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Responsive input is what makes games feel good to play. The key pattern for keyboard input is tracking held keys in a Set — keydown adds the key, keyup removes it — and checking the Set in update() each frame. This gives smooth, frame-rate-synchronized movement rather than choppy, keyboard-repeat-rate movement.\n\nFor mouse input, you track the current position and whether the button is held. For touch on mobile, you mirror the mouse pattern using touchstart, touchmove, and touchend. An action map abstracts input from game logic — JUMP can be Space, W, or a touch button without changing any game code.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Keyboard, mouse, touch, and action mapping',
          content: `// ── Keyboard ──────────────────────────────────────
const keys = new Set();
window.addEventListener('keydown', e => { keys.add(e.code); e.preventDefault(); });
window.addEventListener('keyup',   e => keys.delete(e.code));

// ── Mouse ─────────────────────────────────────────
const mouse = { x: 0, y: 0, down: false };
canvas.addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
});
canvas.addEventListener('mousedown', () => { mouse.down = true;  });
canvas.addEventListener('mouseup',   () => { mouse.down = false; });

// ── Touch (mirrors mouse) ─────────────────────────
canvas.addEventListener('touchstart', e => {
  e.preventDefault();
  const r = canvas.getBoundingClientRect();
  mouse.x = e.touches[0].clientX - r.left;
  mouse.y = e.touches[0].clientY - r.top;
  mouse.down = true;
}, { passive: false });
canvas.addEventListener('touchmove', e => {
  e.preventDefault();
  const r = canvas.getBoundingClientRect();
  mouse.x = e.touches[0].clientX - r.left;
  mouse.y = e.touches[0].clientY - r.top;
}, { passive: false });
canvas.addEventListener('touchend', () => { mouse.down = false; });

// ── Action Map (decouple device from game logic) ──
const Actions = {
  LEFT:  () => keys.has('ArrowLeft')  || keys.has('KeyA'),
  RIGHT: () => keys.has('ArrowRight') || keys.has('KeyD'),
  JUMP:  () => keys.has('Space') || keys.has('ArrowUp') || keys.has('KeyW'),
  FIRE:  () => mouse.down,
};

// ── In update() ───────────────────────────────────
function update(dt) {
  if (Actions.LEFT())  player.x -= player.speed * dt;
  if (Actions.RIGHT()) player.x += player.speed * dt;
  if (Actions.JUMP() && player.grounded) {
    player.vy = -500;
    player.grounded = false;
  }
}`,
        },
        {
          type: 'warning',
          content: '',
          title: 'Call preventDefault() on Arrow Keys and Space',
          items: ['Arrow keys and Space scroll the browser page by default. Calling e.preventDefault() in keydown stops that — otherwise players scroll the page while trying to move or jump.'],
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Store held keys in a Set. keydown adds, keyup removes. Check the Set in update() each frame.',
            'Mouse coords must be offset by canvas.getBoundingClientRect() to be in canvas space.',
            'Touch events mirror mouse: touchstart → mousedown, touchmove → mousemove, touchend → mouseup.',
            'Action mapping decouples the device from game logic — remapping controls = changing one object.',
            'e.preventDefault() on ArrowLeft/Right/Up/Down/Space prevents page scrolling during gameplay.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-3-ex1',
          type: 'coding',
          title: 'Input to Horizontal Velocity',
          description: `Write a function inputVx(leftHeld, rightHeld, speed) that returns horizontal velocity.

Rules:
• Only left → -speed
• Only right → +speed
• Both held → 0 (cancel out)
• Neither → 0

Examples:
• inputVx(false, true,  200) → 200
• inputVx(true,  false, 200) → -200
• inputVx(true,  true,  200) → 0
• inputVx(false, false, 200) → 0`,
          starterCode: `function inputVx(leftHeld, rightHeld, speed) {
  // Return the correct horizontal velocity
}`,
          solution: `function inputVx(leftHeld, rightHeld, speed) {
  if (leftHeld && !rightHeld)  return -speed;
  if (rightHeld && !leftHeld)  return  speed;
  return 0;
}`,
          testCases: [
            { input: [false, true,  200], expected:  200 },
            { input: [true,  false, 200], expected: -200 },
            { input: [true,  true,  200], expected:  0 },
            { input: [false, false, 200], expected:  0 },
          ],
          hints: ['Check that only one direction is held at a time', 'Return 0 as the default for both-held or neither-held cases'],
        },
      ],
      quiz: [
        {
          question: 'Why track input with a Set rather than moving directly in the keydown event handler?',
          options: [
            'Event handlers are too slow for games',
            'Movement in the keydown handler runs at keyboard repeat rate, not 60fps — causing choppy movement',
            'Sets use less memory than event listeners',
            'keydown only fires once total per key',
          ],
          correct: 1,
          explanation: 'keydown fires at the OS keyboard repeat rate (~10Hz after a delay). Moving in the handler makes movement choppy and uneven. Checking the Set in update() gives smooth 60fps movement.',
        },
      ],
    },

    // ── LESSON 4: Sprites & Animation ────────────────────────────────────────
    {
      id: 'game-4',
      title: 'Sprites & Animation',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'A sprite sheet is a single image file containing all animation frames laid out in a grid — one row per animation (run, jump, idle, attack), each cell one frame. Instead of loading dozens of individual images you load one image and use the 9-argument drawImage() to show only the current frame.\n\nAnimation is driven by elapsed time. After every frameDuration milliseconds, the frame index advances to the next cell. When it reaches the end of the row, it wraps back to frame 0. This approach is efficient (one HTTP request, one GPU texture) and flexible — you define all animations as a table of row and frame count.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Sprite sheet animation system',
          content: `// ── Load the sprite sheet ─────────────────────────
const sheet = new Image();
sheet.src = 'player.png';
// Example sheet: 4 rows × 6 columns of 32×48 frames
// Row 0: idle (2 frames), Row 1: run (6 frames), Row 2: jump (3 frames)

const FRAME_W = 32, FRAME_H = 48;

const ANIMS = {
  idle:   { row: 0, frames: 2, fps: 4 },
  run:    { row: 1, frames: 6, fps: 12 },
  jump:   { row: 2, frames: 3, fps: 10 },
};

const anim = { name: 'idle', frame: 0, elapsed: 0 };

// ── Switch animation (resets frame) ──────────────
function setAnim(name) {
  if (anim.name !== name) {
    anim.name = name;
    anim.frame = 0;
    anim.elapsed = 0;
  }
}

// ── Advance frame based on elapsed time ──────────
function updateAnim(dt) {
  const def = ANIMS[anim.name];
  anim.elapsed += dt;
  const frameDuration = 1 / def.fps;
  if (anim.elapsed >= frameDuration) {
    anim.elapsed -= frameDuration;
    anim.frame = (anim.frame + 1) % def.frames;
  }
}

// ── Draw the current frame ────────────────────────
function drawSprite(ctx, x, y, facingLeft = false) {
  const def = ANIMS[anim.name];
  const sx = anim.frame * FRAME_W;   // x offset into sheet
  const sy = def.row   * FRAME_H;   // y offset into sheet

  if (facingLeft) {
    ctx.save();
    ctx.translate(x + FRAME_W, y);
    ctx.scale(-1, 1);
    ctx.drawImage(sheet, sx, sy, FRAME_W, FRAME_H, 0, 0, FRAME_W, FRAME_H);
    ctx.restore();
  } else {
    ctx.drawImage(sheet, sx, sy, FRAME_W, FRAME_H, x, y, FRAME_W, FRAME_H);
  }
}

// ── In update() ───────────────────────────────────
function update(dt) {
  if (player.grounded) {
    setAnim(Math.abs(player.vx) > 5 ? 'run' : 'idle');
  } else {
    setAnim('jump');
  }
  updateAnim(dt);
}`,
        },
        {
          type: 'tip',
          title: 'Start with Colored Rectangles',
          content: 'Build the full game with colored rectangles first. Add a sprite sheet once everything works. Free sprites at OpenGameArt.org and itch.io/game-assets — look for CC0 (public domain) licenses.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Sprite sheet: all animation frames in one image (one HTTP request, one GPU texture upload).',
            'drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh) clips source region sx/sy/sw/sh and draws it at dx/dy.',
            'Frame index = Math.floor(elapsed * fps) % totalFrames — advances automatically.',
            'Always call setAnim() to switch animations — it resets frameIdx and elapsed to avoid skipping.',
            'Flip horizontally: ctx.translate(x + w, y) + ctx.scale(-1, 1) inside save()/restore().',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-4-ex1',
          type: 'coding',
          title: 'Current Animation Frame',
          description: `Write a function frameIdx(elapsedMs, frameDurationMs, totalFrames) that returns which frame to display.

Examples:
• frameIdx(0,   100, 4) → 0   (start of animation)
• frameIdx(100, 100, 4) → 1   (second frame)
• frameIdx(350, 100, 4) → 3   (fourth frame)
• frameIdx(400, 100, 4) → 0   (loops back)
• frameIdx(250, 100, 4) → 2`,
          starterCode: `function frameIdx(elapsedMs, frameDurationMs, totalFrames) {
  // Which frame at this elapsed time?
}`,
          solution: `function frameIdx(elapsedMs, frameDurationMs, totalFrames) {
  return Math.floor(elapsedMs / frameDurationMs) % totalFrames;
}`,
          testCases: [
            { input: [0,   100, 4], expected: 0 },
            { input: [100, 100, 4], expected: 1 },
            { input: [350, 100, 4], expected: 3 },
            { input: [400, 100, 4], expected: 0 },
            { input: [250, 100, 4], expected: 2 },
          ],
          hints: ['Math.floor(elapsed / duration) gives total frames elapsed so far', 'Use % totalFrames to wrap around'],
        },
      ],
      quiz: [
        {
          question: 'Which drawImage() form clips a specific region from a sprite sheet?',
          options: [
            'drawImage(img, dx, dy)',
            'drawImage(img, dx, dy, dw, dh)',
            'drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)',
            'drawImage(img, sx, sy, dx, dy)',
          ],
          correct: 2,
          explanation: 'The 9-argument form: sx/sy is the source position in the sheet, sw/sh is the clip size, dx/dy is the canvas destination, dw/dh is the rendered size. This is the one used to cut out individual frames.',
        },
      ],
    },

    // ── LESSON 5: Collision Detection & Response ──────────────────────────────
    {
      id: 'game-5',
      title: 'Collision Detection & Response',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Collision detection determines when two game objects are overlapping. The two most common shapes are AABB (Axis-Aligned Bounding Box — a non-rotating rectangle) and circles. Detection tells you IF objects are colliding; response tells you WHAT to do about it.\n\nThe standard 2D platformer response is the minimum translation vector (MTV): find the smallest push that separates the two objects, then move the player by that amount. If the push was upward (sep.y < 0), the player landed on something — set grounded = true and clear vertical velocity.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'AABB detection, MTV response, and circle collision',
          content: `// ── AABB Detection ───────────────────────────────
function aabbCollides(a, b) {
  return (
    a.x < b.x + b.width  &&
    a.x + a.width  > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

// ── MTV Response: push a out of b ────────────────
function aabbResolve(a, b) {
  const overlapX = Math.min(a.x + a.width  - b.x, b.x + b.width  - a.x);
  const overlapY = Math.min(a.y + a.height - b.y, b.y + b.height - a.y);

  // Push along the axis with the smallest overlap
  if (overlapX < overlapY) {
    return { x: a.x < b.x ? -overlapX : overlapX, y: 0 };
  } else {
    return { x: 0, y: a.y < b.y ? -overlapY : overlapY };
  }
}

// ── Circle Detection ──────────────────────────────
function circleCollides(a, b) {
  const dx = a.cx - b.cx;
  const dy = a.cy - b.cy;
  const minDist = a.radius + b.radius;
  return dx*dx + dy*dy < minDist * minDist;  // squared — avoids sqrt
}

// ── Usage in update() ────────────────────────────
function update(dt) {
  // Move first
  player.x += player.vx * dt;
  player.y += player.vy * dt;
  player.grounded = false;  // reset before checking

  // Then detect and resolve
  for (const tile of solidTiles) {
    if (aabbCollides(player, tile)) {
      const sep = aabbResolve(player, tile);
      player.x += sep.x;
      player.y += sep.y;

      // Landing on top of something
      if (sep.y < 0) {
        player.vy = 0;
        player.grounded = true;
      }
      // Hitting a ceiling
      if (sep.y > 0) player.vy = 0;
      // Hitting a wall
      if (sep.x !== 0) player.vx = 0;
    }
  }
}`,
        },
        {
          type: 'tip',
          title: 'Use Squared Distance for Circle Checks',
          content: 'For detection-only, compare dx*dx + dy*dy < (r1+r2)*(r1+r2) instead of computing Math.sqrt(). Square root is expensive — avoiding it in tight collision loops makes a noticeable difference.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'AABB: two rectangles overlap when they intersect on BOTH x and y axes simultaneously.',
            'Always move first, then detect and resolve — never predict future positions.',
            'MTV: push the entity out along the axis of smallest overlap (minimum translation vector).',
            'Set grounded = false before collision checks. Set grounded = true only when sep.y < 0 (landed on top).',
            'Circle detection: avoid sqrt — compare distSquared < (r1+r2)^2 instead.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-5-ex1',
          type: 'coding',
          title: 'AABB Collision Check',
          description: `Write a function aabbCollides(a, b) that returns true if two rectangles overlap.

Each has: x, y (top-left corner), width, height.

Examples:
• aabbCollides({x:0,y:0,width:50,height:50}, {x:25,y:25,width:50,height:50}) → true
• aabbCollides({x:0,y:0,width:50,height:50}, {x:60,y:0,width:50,height:50})  → false`,
          starterCode: `function aabbCollides(a, b) {
  // Check overlap on both axes simultaneously
}`,
          solution: `function aabbCollides(a, b) {
  return (
    a.x < b.x + b.width  &&
    a.x + a.width  > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}`,
          testCases: [
            { input: [{ x:0,  y:0,  width:50, height:50 }, { x:25, y:25, width:50, height:50 }], expected: true  },
            { input: [{ x:0,  y:0,  width:50, height:50 }, { x:60, y:0,  width:50, height:50 }], expected: false },
            { input: [{ x:0,  y:0,  width:50, height:50 }, { x:0,  y:60, width:50, height:50 }], expected: false },
            { input: [{ x:10, y:10, width:30, height:30 }, { x:0,  y:0,  width:50, height:50 }], expected: true  },
          ],
          hints: ['Think about when they DON\'t overlap: a is entirely left/right/above/below b', 'Negate the no-overlap conditions'],
        },
        {
          id: 'game-5-ex2',
          type: 'coding',
          title: 'Circle Collision Check',
          description: `Write a function circleCollides(a, b) that returns true if two circles overlap.

Each has: cx, cy (center), radius.

Two circles collide when the distance between centers < sum of radii.
Use squared distance to avoid Math.sqrt.

Examples:
• circleCollides({cx:0,cy:0,radius:10}, {cx:15,cy:0,radius:10}) → true  (dist=15 < 20)
• circleCollides({cx:0,cy:0,radius:5},  {cx:20,cy:0,radius:5})  → false (dist=20 > 10)`,
          starterCode: `function circleCollides(a, b) {
  // Use squared distance — no Math.sqrt needed
}`,
          solution: `function circleCollides(a, b) {
  const dx = a.cx - b.cx;
  const dy = a.cy - b.cy;
  const minDist = a.radius + b.radius;
  return dx * dx + dy * dy < minDist * minDist;
}`,
          testCases: [
            { input: [{ cx:0,  cy:0, radius:10 }, { cx:15, cy:0, radius:10 }], expected: true  },
            { input: [{ cx:0,  cy:0, radius:5  }, { cx:20, cy:0, radius:5  }], expected: false },
            { input: [{ cx:0,  cy:0, radius:10 }, { cx:10, cy:0, radius:10 }], expected: true  },
            { input: [{ cx:50, cy:50,radius:20 }, { cx:50, cy:70, radius:5 }], expected: true, label: 'Vertical overlap (dist=20 < 25)' },
          ],
          hints: ['dx*dx + dy*dy = squared distance, no sqrt needed', 'Compare to (r1+r2)^2'],
        },
      ],
      quiz: [
        {
          question: 'What is the correct order of operations for collision in a game loop?',
          options: [
            'Detect → Move → Resolve',
            'Move → Detect → Resolve',
            'Resolve → Move → Detect',
            'Move → Resolve → Detect',
          ],
          correct: 1,
          explanation: 'Always move first, then detect whether the new position overlaps something, then push the entity back out. Trying to predict future overlap before moving is complex and error-prone.',
        },
      ],
    },

    // ── LESSON 6: Game Physics ────────────────────────────────────────────────
    {
      id: 'game-6',
      title: 'Game Physics',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Game physics doesn\'t need to be physically accurate — it needs to feel good. Real gravity is 9.8 m/s²; game gravity is typically 800–1500 pixels/s² so jumps feel snappy rather than floaty. The model is Euler integration: acceleration changes velocity each frame, velocity changes position each frame.\n\nGravity is a constant downward acceleration applied every frame. Jumping is an instant upward velocity impulse (vy = -jumpForce). Friction slows horizontal movement by a percentage each frame. Restitution (bounciness) multiplies vertical velocity by a fraction on impact — 0 = no bounce, 1 = perfectly elastic. Tuning these constants by feel is part of game design.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Gravity, jumping, friction, and bouncing',
          content: `// ── Physics Constants (tune these by feel) ───────
const GRAVITY    = 1200;  // pixels/s²  (downward)
const JUMP_FORCE =  550;  // pixels/s   (upward impulse)
const FRICTION   =   10;  // deceleration factor per second
const RESTITUTION = 0.6;  // bounce energy kept (0–1)
const GROUND_Y   =  550;  // y-coordinate of the ground

const player = { x: 100, y: 300, vx: 0, vy: 0, grounded: false };

function update(dt) {
  // ── Apply gravity (acceleration → velocity) ───
  player.vy += GRAVITY * dt;

  // ── Jump: instant upward velocity impulse ─────
  if (keys.has('Space') && player.grounded) {
    player.vy = -JUMP_FORCE;
    player.grounded = false;
  }

  // ── Horizontal friction ───────────────────────
  player.vx -= player.vx * FRICTION * dt;
  if (Math.abs(player.vx) < 1) player.vx = 0;  // snap to zero

  // ── Apply velocity (velocity → position) ──────
  player.x += player.vx * dt;
  player.y += player.vy * dt;

  // ── Simple ground collision ───────────────────
  player.grounded = false;
  if (player.y >= GROUND_Y) {
    player.y = GROUND_Y;
    player.vy = 0;
    player.grounded = true;
  }

  player.x = Math.max(0, Math.min(canvas.width - 30, player.x));
}

// ── Bouncy ball ───────────────────────────────────
function updateBall(ball, dt) {
  ball.vy += GRAVITY * dt;
  ball.x  += ball.vx * dt;
  ball.y  += ball.vy * dt;

  if (ball.y + ball.radius >= GROUND_Y) {
    ball.y  = GROUND_Y - ball.radius;
    ball.vy = -ball.vy * RESTITUTION;  // bounce with energy loss
    ball.vx *= 0.9;                     // rolling friction
  }
}`,
        },
        {
          type: 'tip',
          title: 'Tune Physics for Feel, Not Accuracy',
          content: 'The best-feeling platformers use unrealistically strong gravity. Start with gravity=1200 and jump_force=550, then adjust. A good jump should reach its peak in about 0.3–0.5 seconds. Playtest constantly — numbers on screen mean nothing without feeling them.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Euler integration: vy += gravity * dt each frame, then y += vy * dt.',
            'Jumping = instant upward velocity impulse (vy = -jumpForce). Only allow when grounded.',
            'Friction: vx -= vx * friction * dt — percentage deceleration each frame.',
            'Restitution: vy *= -restitution on impact. 0 = dead stop, 1 = perfect bounce.',
            'Snap small velocities to zero (if abs(vx) < 1 → vx = 0) to avoid infinite sliding.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-6-ex1',
          type: 'coding',
          title: 'Apply Gravity',
          description: `Write a function applyGravity(vy, gravity, dt) that returns the new vertical velocity after one frame of gravity.

Examples:
• applyGravity(0,    1000, 0.1)  → 100
• applyGravity(100,  1000, 0.1)  → 200
• applyGravity(-500, 1000, 0.2)  → -300`,
          starterCode: `function applyGravity(vy, gravity, dt) {
  // Return vy after one frame of downward acceleration
}`,
          solution: `function applyGravity(vy, gravity, dt) {
  return vy + gravity * dt;
}`,
          testCases: [
            { input: [0,    1000, 0.1],  expected: 100  },
            { input: [100,  1000, 0.1],  expected: 200  },
            { input: [-500, 1000, 0.2],  expected: -300 },
            { input: [0,    800,  0.25], expected: 200  },
          ],
          hints: ['vy += gravity * dt — same pattern as any constant acceleration'],
        },
        {
          id: 'game-6-ex2',
          type: 'coding',
          title: 'Bounce Velocity',
          description: `Write a function bounce(vy, restitution) that returns the new vy after bouncing off a surface.

The velocity reverses direction and loses energy by the restitution factor.

Examples:
• bounce(300,  0.6) → -180   (300 * -0.6)
• bounce(500,  1.0) → -500   (perfect elastic bounce)
• bounce(200,  0.0) → 0      (no bounce — dead stop)`,
          starterCode: `function bounce(vy, restitution) {
  // Reverse velocity and apply energy loss
}`,
          solution: `function bounce(vy, restitution) {
  return -vy * restitution;
}`,
          testCases: [
            { input: [300, 0.6], expected: -180 },
            { input: [500, 1.0], expected: -500 },
            { input: [200, 0.0], expected: 0   },
            { input: [400, 0.5], expected: -200 },
          ],
          hints: ['Reverse the velocity by negating it', 'Multiply by restitution to apply energy loss'],
        },
      ],
      quiz: [
        {
          question: 'In Canvas coordinates, jumping means:',
          options: [
            'Setting vy to a large positive value',
            'Setting vy to a large negative value',
            'Setting gravity to zero',
            'Incrementing y by a fixed amount each frame',
          ],
          correct: 1,
          explanation: 'Y increases downward in canvas. Jumping = vy = -jumpForce (upward = negative y direction). Gravity then gradually increases vy back toward positive, creating the jump arc.',
        },
      ],
    },

    // ── LESSON 7: Game States & Scene Management ──────────────────────────────
    {
      id: 'game-7',
      title: 'Game States & Scene Management',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Every game needs more than gameplay — it needs a title screen, a pause menu, a game over screen. A finite state machine (FSM) is the standard solution: the game is always in exactly one state (MENU, PLAYING, PAUSED, GAME_OVER), and events trigger transitions between states.\n\nThe game loop\'s update() and render() switch on the current state and call the appropriate logic. Scene objects scale this pattern — each state becomes an object with enter(), exit(), update(), and render() methods, allowing each screen to have clean setup and teardown.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Game state machine and scene manager',
          content: `// ── State constants ───────────────────────────────
const S = { MENU: 'menu', PLAYING: 'playing', PAUSED: 'paused', OVER: 'gameover' };
let state = S.MENU;

// ── Transition helper ─────────────────────────────
function goTo(newState) {
  state = newState;
  if (newState === S.PLAYING) resetGame();  // always reset on entering gameplay
}

// ── Update switches on state ──────────────────────
function update(dt) {
  switch (state) {
    case S.MENU:
      if (keys.has('Enter')) goTo(S.PLAYING);
      break;
    case S.PLAYING:
      if (keys.has('Escape')) { goTo(S.PAUSED); break; }
      updateGameplay(dt);
      if (playerDead) goTo(S.OVER);
      break;
    case S.PAUSED:
      if (keys.has('Escape')) goTo(S.PLAYING);
      break;
    case S.OVER:
      if (keys.has('Enter')) goTo(S.MENU);
      break;
  }
  keys.delete('Enter');   // consume single-press keys
  keys.delete('Escape');
}

// ── Render switches on state ──────────────────────
function render() {
  switch (state) {
    case S.MENU:    drawMenu();    break;
    case S.PLAYING: drawGame();    break;
    case S.PAUSED:  drawGame(); drawPauseOverlay(); break;
    case S.OVER:    drawGameOver(); break;
  }
}

// ── Scene Manager (scalable version) ─────────────
class SceneManager {
  constructor() { this.scene = null; }
  change(next) {
    this.scene?.exit?.();
    this.scene = next;
    this.scene?.enter?.();
  }
  update(dt)   { this.scene?.update(dt); }
  render(ctx)  { this.scene?.render(ctx); }
}`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'The game is always in exactly one state. Events (keypress, player death, timer) trigger transitions.',
            'switch(state) in update() and render() keeps each screen\'s logic cleanly separated.',
            'Always call resetGame() when entering PLAYING — leftover state from a previous run causes bugs.',
            'PAUSED renders the game world first, then a translucent overlay — not a blank screen.',
            'Consume single-press keys (delete from Set after checking) so one press doesn\'t trigger multiple transitions.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-7-ex1',
          type: 'coding',
          title: 'State Transition Table',
          description: `Write a function nextState(current, event) that returns the next game state.

Transitions:
• menu + start      → playing
• playing + pause   → paused
• playing + die     → gameover
• paused + resume   → playing
• gameover + restart → playing
• Anything else → return current unchanged

Examples:
• nextState('menu', 'start')       → 'playing'
• nextState('playing', 'pause')    → 'paused'
• nextState('paused', 'resume')    → 'playing'
• nextState('menu', 'pause')       → 'menu'`,
          starterCode: `function nextState(current, event) {
  // Return the new state based on current + event
}`,
          solution: `function nextState(current, event) {
  if (current === 'menu'     && event === 'start')   return 'playing';
  if (current === 'playing'  && event === 'pause')   return 'paused';
  if (current === 'playing'  && event === 'die')     return 'gameover';
  if (current === 'paused'   && event === 'resume')  return 'playing';
  if (current === 'gameover' && event === 'restart') return 'playing';
  return current;
}`,
          testCases: [
            { input: ['menu',     'start'],   expected: 'playing'  },
            { input: ['playing',  'pause'],   expected: 'paused'   },
            { input: ['playing',  'die'],     expected: 'gameover' },
            { input: ['paused',   'resume'],  expected: 'playing'  },
            { input: ['gameover', 'restart'], expected: 'playing'  },
            { input: ['menu',     'pause'],   expected: 'menu'     },
          ],
          hints: ['Check each valid transition with an if statement', 'Return current as the default fallback'],
        },
      ],
      quiz: [
        {
          question: 'When entering the PLAYING state from GAME_OVER, you should:',
          options: [
            'Continue from exactly where the player left off',
            'Call resetGame() to clear all leftover state',
            'Keep score but reset player position only',
            'Load from the last auto-save',
          ],
          correct: 1,
          explanation: 'Always fully reset on entering PLAYING. Leftover enemies, timers, flags, and positions from the last run will cause subtle and hard-to-reproduce bugs. Clean slate every time.',
        },
      ],
    },

    // ── LESSON 8: Enemies & Basic Game AI ────────────────────────────────────
    {
      id: 'game-8',
      title: 'Enemies & Basic Game AI',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Most game AI doesn\'t need machine learning — it needs simple, readable state-driven behavior. Each enemy has a state machine: IDLE → PATROL → CHASE → ATTACK → DEAD. Transitions are triggered by simple checks: is the player within sight range? Is the player within attack range?\n\nChasing is just normalizing the vector from the enemy to the player and moving along it. Patrolling is moving between two points and flipping direction at each endpoint. These simple behaviors combine to create engaging gameplay. Adding a cooldown timer prevents enemies from attacking every frame.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Enemy AI with patrol, chase, and attack states',
          content: `const SIGHT_RANGE  = 200;  // px — enemy detects player
const ATTACK_RANGE =  45;  // px — enemy can hit player
const CHASE_SPEED  = 120;  // px/s
const PATROL_SPEED =  60;  // px/s

function dist(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y;
  return Math.sqrt(dx*dx + dy*dy);
}

// ── Create an enemy ───────────────────────────────
function createEnemy(x, y, patrolMin, patrolMax) {
  return {
    x, y, state: 'patrol', direction: 1,
    hp: 3, damage: 1,
    attackTimer: 0, attackCooldown: 1.2,
    patrolMin, patrolMax,
    width: 32, height: 48,
  };
}

// ── Update one enemy ──────────────────────────────
function updateEnemy(enemy, player, dt) {
  if (enemy.state === 'dead') return;

  const d = dist(enemy, player);

  // ── State transition based on distance ────────
  if      (d < ATTACK_RANGE) enemy.state = 'attack';
  else if (d < SIGHT_RANGE)  enemy.state = 'chase';
  else                        enemy.state = 'patrol';

  // ── Behavior for each state ───────────────────
  switch (enemy.state) {
    case 'patrol':
      enemy.x += enemy.direction * PATROL_SPEED * dt;
      if (enemy.x >= enemy.patrolMax) { enemy.x = enemy.patrolMax; enemy.direction = -1; }
      if (enemy.x <= enemy.patrolMin) { enemy.x = enemy.patrolMin; enemy.direction =  1; }
      break;

    case 'chase': {
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const len = Math.sqrt(dx*dx + dy*dy);
      enemy.x += (dx / len) * CHASE_SPEED * dt;
      enemy.y += (dy / len) * CHASE_SPEED * dt;
      break;
    }
    case 'attack':
      enemy.attackTimer -= dt;
      if (enemy.attackTimer <= 0) {
        player.hp -= enemy.damage;
        enemy.attackTimer = enemy.attackCooldown;
      }
      break;
  }
}

// ── Take damage (called when player attacks) ──────
function hitEnemy(enemy, damage) {
  enemy.hp -= damage;
  if (enemy.hp <= 0) enemy.state = 'dead';
}`,
        },
        {
          type: 'tip',
          title: 'Keep AI Simple and Readable',
          content: 'Resistance to adding complex AI too early — simple patrol + chase + attack creates satisfying gameplay. Add line-of-sight, pathfinding, and group behaviors only after the basics feel good and your game is fun to play.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Enemy AI = state machine: PATROL → CHASE → ATTACK → DEAD. States are driven by distance checks.',
            'Chase: normalize the vector from enemy to player, move along it at chase speed.',
            'Patrol: move between patrolMin and patrolMax, flip direction variable at each end.',
            'Attack cooldown: attackTimer decrements by dt each frame, resets to attackCooldown after each hit.',
            'Dead state: stop all behavior, trigger a death animation, then remove from the enemies array.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-8-ex1',
          type: 'coding',
          title: 'Enemy AI Decision',
          description: `Write a function enemyDecide(dist, sightRange, attackRange) that returns the AI state.

Rules (check in this order):
• dist < attackRange → 'attack'
• dist < sightRange  → 'chase'
• otherwise          → 'patrol'

Examples:
• enemyDecide(30,  200, 45) → 'attack'
• enemyDecide(100, 200, 45) → 'chase'
• enemyDecide(300, 200, 45) → 'patrol'`,
          starterCode: `function enemyDecide(dist, sightRange, attackRange) {
  // Return 'attack', 'chase', or 'patrol'
}`,
          solution: `function enemyDecide(dist, sightRange, attackRange) {
  if (dist < attackRange) return 'attack';
  if (dist < sightRange)  return 'chase';
  return 'patrol';
}`,
          testCases: [
            { input: [30,  200, 45], expected: 'attack'  },
            { input: [100, 200, 45], expected: 'chase'   },
            { input: [300, 200, 45], expected: 'patrol'  },
            { input: [44,  200, 45], expected: 'attack'  },
            { input: [199, 200, 45], expected: 'chase'   },
            { input: [201, 200, 45], expected: 'patrol'  },
          ],
          hints: ['Check the smallest radius first (attack range), then sight range', 'Default return is patrol'],
        },
      ],
      quiz: [
        {
          question: 'Why do enemies need an attackCooldown timer?',
          options: [
            'To make the game run at a higher frame rate',
            'Without it, the enemy attacks every frame (up to 60x/second) instead of once per second',
            'To synchronize with the animation frame count',
            'To prevent the enemy from chasing the player',
          ],
          correct: 1,
          explanation: 'Without a cooldown, an enemy in ATTACK state deals damage every single frame. At 60fps that\'s 60 hits per second — the player dies instantly. A cooldown timer controls the actual attack rate.',
        },
      ],
    },

    // ── LESSON 9: Level Design, Audio & UI ───────────────────────────────────
    {
      id: 'game-9',
      title: 'Level Design, Audio & UI',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Tilemaps are the standard way to design 2D levels: a 2D array where each integer maps to a tile type (0 = empty, 1 = solid ground, 2 = water, 3 = spike). To find which tile is at a world position, divide by TILE_SIZE and floor. This lookup is used for collision, rendering, and game logic.\n\nThe Web Audio API lets you create retro sound effects in code using oscillators — no audio files needed. Your HUD overlays information (score, health, lives) drawn on the canvas after the game world, so it always appears on top.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Tilemaps, Web Audio, and HUD rendering',
          content: `// ── Tilemap ──────────────────────────────────────
const TILE = 32;
const level = [
  [1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,1],
  [1,0,0,0,1,0,0,0,0,1],
  [1,0,0,0,0,0,1,0,0,1],
  [1,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1],
];
const TILE_COLOR = { 1: '#4a7c59' };

function drawTilemap(ctx) {
  for (let r = 0; r < level.length; r++) {
    for (let c = 0; c < level[r].length; c++) {
      const t = level[r][c];
      if (!t) continue;
      ctx.fillStyle = TILE_COLOR[t] ?? '#888';
      ctx.fillRect(c * TILE, r * TILE, TILE, TILE);
    }
  }
}

// Convert world pixel position to tile value
function getTileAt(worldX, worldY) {
  const c = Math.floor(worldX / TILE);
  const r = Math.floor(worldY / TILE);
  if (r < 0 || r >= level.length || c < 0 || c >= level[0].length) return 1;
  return level[r][c];
}

// ── Web Audio sound effects ───────────────────────
// Create AudioContext inside a user event (click/keydown)
let audioCtx;
function initAudio() { audioCtx = new AudioContext(); }

function playTone(freq, dur, type = 'square') {
  if (!audioCtx) return;
  const osc  = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

// Usage: playTone(880, 0.06)   → jump
//        playTone(220, 0.3, 'sawtooth') → hurt

// ── HUD (drawn LAST so it appears on top) ─────────
function drawHUD(ctx, hp, maxHp, score, lives) {
  ctx.save();

  ctx.fillStyle = 'white';
  ctx.font = 'bold 18px monospace';
  ctx.fillText(\`Score: \${score}\`, 12, 26);
  ctx.fillText(\`Lives: \${'♥'.repeat(lives)}\`, 12, 50);

  // Health bar
  const bw = 150, bh = 12;
  ctx.fillStyle = '#333';
  ctx.fillRect(12, 58, bw, bh);
  ctx.fillStyle = hp / maxHp > 0.3 ? '#2ecc71' : '#e74c3c';
  ctx.fillRect(12, 58, bw * (hp / maxHp), bh);
  ctx.strokeStyle = 'white';
  ctx.strokeRect(12, 58, bw, bh);

  ctx.restore();
}`,
        },
        {
          type: 'warning',
          content: '',
          title: 'AudioContext Requires User Interaction',
          items: ['Browsers block audio autoplay. Create the AudioContext and call audioCtx.resume() inside a user event — click, keydown, or touchstart. Never create it at the top level of your script.'],
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Tilemap: 2D integer array. col = Math.floor(x/TILE), row = Math.floor(y/TILE).',
            'getTileAt(x, y) converts world pixel coords to a tile value for collision queries.',
            'Web Audio: createOscillator() + createGain() → retro sound effects with zero audio files.',
            'AudioContext must be created inside a user interaction handler — browsers block autoplay.',
            'Always render the HUD last in render() so it draws on top of the game world.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-9-ex1',
          type: 'coding',
          title: 'Tilemap Lookup',
          description: `Write a function getTile(map, worldX, worldY, tileSize) that returns the tile value at a pixel position.

Return 1 (solid) for out-of-bounds positions.

Examples (tileSize = 32):
• getTile([[0,1],[1,0]], 0,  0,  32) → 0  (row=0, col=0)
• getTile([[0,1],[1,0]], 33, 0,  32) → 1  (row=0, col=1)
• getTile([[0,1],[1,0]], 33, 33, 32) → 0  (row=1, col=1)
• getTile([[0,1],[1,0]], -1, 0,  32) → 1  (out of bounds)`,
          starterCode: `function getTile(map, worldX, worldY, tileSize) {
  // Convert pixel coords to row/col, return 1 for out of bounds
}`,
          solution: `function getTile(map, worldX, worldY, tileSize) {
  const col = Math.floor(worldX / tileSize);
  const row = Math.floor(worldY / tileSize);
  if (row < 0 || row >= map.length || col < 0 || col >= map[0].length) return 1;
  return map[row][col];
}`,
          testCases: [
            { input: [[[0,1],[1,0]], 0,  0,  32], expected: 0 },
            { input: [[[0,1],[1,0]], 33, 0,  32], expected: 1 },
            { input: [[[0,1],[1,0]], 33, 33, 32], expected: 0 },
            { input: [[[0,1],[1,0]], -1, 0,  32], expected: 1 },
            { input: [[[0,1],[1,0]], 0,  65, 32], expected: 1 },
          ],
          hints: ['col = Math.floor(worldX / tileSize), row = Math.floor(worldY / tileSize)', 'Check both row and col are within bounds before indexing the array'],
        },
      ],
      quiz: [
        {
          question: 'Why should you render the HUD last in the render function?',
          options: [
            'For performance — Canvas optimizes later draws',
            'So it appears on top of the game world and is always fully visible',
            'The Canvas API requires HUD elements to be drawn last',
            'So players can see the game world through it',
          ],
          correct: 1,
          explanation: 'Canvas draws in painter\'s order — later draws appear on top of earlier ones. Rendering the HUD last ensures the score, health bar, and lives always appear above the game world.',
        },
      ],
    },

    // ── LESSON 10: Saving, Testing & Publishing ───────────────────────────────
    {
      id: 'game-10',
      title: 'Saving, Testing & Publishing',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Finishing a game means three things: persisting player progress between sessions, verifying your game logic is correct, and shipping it to actual players.\n\nlocalStorage stores key-value string pairs in the browser — JSON.stringify converts your save object to a string, JSON.parse reads it back. Always wrap both in try/catch since storage can be full or contain corrupted data.\n\nTesting game logic means extracting pure functions (score calculation, collision math, state transitions) and writing simple assert() tests. No framework required. Publishing a Canvas game is as simple as hosting the HTML file: itch.io accepts a zip, GitHub Pages is free, Netlify deploys in seconds.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Save system and publishing checklist',
          content: `// ── Save / Load ───────────────────────────────────
const SAVE_KEY = 'mygame_v1';

function saveGame(progress) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      highScore: progress.highScore,
      level:     progress.level,
      unlockedLevels: progress.unlockedLevels,
      version: 1,
    }));
  } catch (e) {
    console.warn('Could not save:', e);
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const save = JSON.parse(raw);
    if (save.version !== 1) return null;  // handle version mismatch
    return save;
  } catch {
    console.warn('Corrupt save — starting fresh');
    return null;
  }
}

// ── Auto-save trigger points ──────────────────────
function onLevelComplete() {
  state.level++;
  state.unlockedLevels = Math.max(state.unlockedLevels, state.level);
  state.highScore = Math.max(state.highScore, state.score);
  saveGame(state);
}

// ── Simple test runner (no framework needed) ──────
function assert(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log((ok ? '✓ PASS' : '✗ FAIL') + ' — ' + label);
  if (!ok) console.error('  Expected:', expected, '\\n  Got:', actual);
}

// Test your pure game logic functions:
assert('clamp keeps value in range', clamp(150, 0, 100), 100);
assert('enemy patrols when far',     enemyDecide(300, 200, 45), 'patrol');
assert('bounce reverses velocity',   bounce(300, 0.6), -180);

// ── Publishing ────────────────────────────────────
// itch.io  → zip index.html + assets → Upload → Kind: HTML
//            Set viewport to match canvas size (e.g. 800×600)
//
// GitHub Pages → push to repo → Settings → Pages → main/root
//
// Netlify → netlify.com/drop → drag your project folder
//
// Pre-publish checklist:
// [ ] Test on mobile (touch events)
// [ ] canvas fits window: canvas.width = window.innerWidth
// [ ] "Click to Start" on title screen (unlocks AudioContext)
// [ ] Disable right-click: canvas.addEventListener('contextmenu', e => e.preventDefault())
// [ ] Test in Chrome, Firefox, Safari, Edge`,
        },
        {
          type: 'tip',
          title: 'Include a Version in Save Data',
          content: 'Always add a version: 1 field to your save object. When you change the save format in a future update, you can detect old saves and migrate or reset them gracefully instead of crashing.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Save: JSON.stringify(obj) → localStorage.setItem(key, str). Load: JSON.parse(localStorage.getItem(key)).',
            'Always wrap JSON.parse in try/catch — corrupt or missing data throws SyntaxError.',
            'Include a version field in saves. Check it on load to handle format changes across updates.',
            'Test pure functions (no DOM) with a simple assert() helper — no testing framework needed.',
            'itch.io: zip HTML+assets, upload as HTML. GitHub Pages: push repo, enable Pages. Netlify: drag-drop.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-10-ex1',
          type: 'coding',
          title: 'Serialize Save Data',
          description: `Write a function serializeSave(score, level) that returns a JSON string with keys "score", "level", and "version" (always 1).

Examples:
• serializeSave(500, 3) → '{"score":500,"level":3,"version":1}'
• serializeSave(0,   1) → '{"score":0,"level":1,"version":1}'`,
          starterCode: `function serializeSave(score, level) {
  // Return the JSON string for this save state
}`,
          solution: `function serializeSave(score, level) {
  return JSON.stringify({ score, level, version: 1 });
}`,
          testCases: [
            { input: [500, 3], expected: '{"score":500,"level":3,"version":1}' },
            { input: [0,   1], expected: '{"score":0,"level":1,"version":1}'   },
          ],
          hints: ['JSON.stringify converts an object to a JSON string', 'Build the object with score, level, and version: 1'],
        },
        {
          id: 'game-10-ex2',
          type: 'coding',
          title: 'High Score Update',
          description: `Write a function updateHighScore(currentHigh, newScore) that returns the new high score.

The high score only updates if newScore is strictly greater than currentHigh.

Examples:
• updateHighScore(100, 200) → 200
• updateHighScore(300, 150) → 300
• updateHighScore(100, 100) → 100`,
          starterCode: `function updateHighScore(currentHigh, newScore) {
  // Return the new high score
}`,
          solution: `function updateHighScore(currentHigh, newScore) {
  return Math.max(currentHigh, newScore);
}`,
          testCases: [
            { input: [100, 200], expected: 200 },
            { input: [300, 150], expected: 300 },
            { input: [100, 100], expected: 100 },
            { input: [0,   500], expected: 500 },
          ],
          hints: ['Math.max returns the larger of two numbers'],
        },
      ],
      quiz: [
        {
          question: 'Why wrap JSON.parse() in try/catch when loading save data?',
          options: [
            'JSON.parse is slow and try/catch speeds it up',
            'Corrupt or tampered save data throws a SyntaxError that would crash the game',
            'localStorage only works inside try/catch blocks',
            'To prevent other players from reading the save file',
          ],
          correct: 1,
          explanation: 'If localStorage contains malformed data (browser update, manual edit, storage quota error), JSON.parse throws a SyntaxError. A try/catch lets you detect this and fall back to a fresh game instead of crashing.',
        },
      ],
    },

  ],
};
