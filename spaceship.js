(() => {
  const text = (key, values) => window.portfolioText ? window.portfolioText(key, values) : key;
  const canvas = document.querySelector("#spaceship-board");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const defeatedElement = document.querySelector("#spaceship-defeated");
  const livesElement = document.querySelector("#spaceship-lives");
  const messageElement = document.querySelector("#spaceship-message");
  const startButton = document.querySelector("#spaceship-start");
  const pauseButton = document.querySelector("#spaceship-pause");
  const restartButton = document.querySelector("#spaceship-restart");
  const directionButtons = document.querySelectorAll("[data-spaceship-direction]");
  const fireButtons = document.querySelectorAll("[data-spaceship-fire]");

  const enemyLimit = 100;
  const player = { width: 28, height: 22, speed: 260 };
  let playerX;
  let enemy;
  let enemyShots;
  let playerShots;
  let defeated;
  let lives;
  let running = false;
  let paused = false;
  let gameOver = false;
  let won = false;
  let animationFrame = null;
  let lastFrameAt = 0;
  let nextEnemyAt = 0;
  let lastShotAt = 0;
  let moveInput = 0;
  let fireRequested = false;

  function resetState() {
    playerX = canvas.width / 2;
    enemy = null;
    enemyShots = [];
    playerShots = [];
    defeated = 0;
    lives = 3;
    running = false;
    paused = false;
    gameOver = false;
    won = false;
    nextEnemyAt = 0;
    lastShotAt = 0;
    moveInput = 0;
    fireRequested = false;
    updateStatus();
    draw();
    setMessage(text("ship.ready"));
    startButton.disabled = false;
    startButton.textContent = text("game.start");
    pauseButton.disabled = true;
  }

  function updateStatus() {
    defeatedElement.textContent = `${defeated}/${enemyLimit}`;
    livesElement.textContent = lives;
  }

  function setMessage(message) {
    messageElement.textContent = message;
  }

  function spawnEnemy(now) {
    if (defeated >= enemyLimit || enemy) return;
    const speed = 34 + Math.random() * 34;
    enemy = {
      x: 40 + Math.random() * (canvas.width - 80),
      y: 38,
      width: 30,
      height: 20,
      vx: (Math.random() > 0.5 ? 1 : -1) * speed,
      vy: 16 + Math.random() * 22,
      nextMoveAt: now + 350 + Math.random() * 650,
      nextAttackAt: now + 700 + Math.random() * 1100,
    };
    setMessage(text("ship.spawn", { count: defeated + 1 }));
  }

  function startGame() {
    if (gameOver || won) resetState();
    running = true;
    paused = false;
    lastFrameAt = performance.now();
    startButton.disabled = true;
    pauseButton.disabled = false;
    pauseButton.textContent = text("game.pause");
    if (animationFrame === null) animationFrame = requestAnimationFrame(gameLoop);
  }

  function togglePause() {
    if (!running || gameOver || won) return;
    paused = !paused;
    pauseButton.textContent = paused ? text("game.resume") : text("game.pause");
    setMessage(paused ? text("ship.paused") : text("ship.resume", { count: defeated + 1 }));
    if (!paused) lastFrameAt = performance.now();
  }

  function restartGame() {
    if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    animationFrame = null;
    resetState();
    startGame();
  }

  function fire(now) {
    if (now - lastShotAt < 240) return;
    lastShotAt = now;
    playerShots.push({ x: playerX, y: canvas.height - 40, speed: 360 });
  }

  function hit(a, b) {
    return Math.abs(a.x - b.x) < (a.width + b.width) / 2 && Math.abs(a.y - b.y) < (a.height + b.height) / 2;
  }

  function defeatEnemy() {
    enemy = null;
    defeated += 1;
    playerShots = [];
    enemyShots = [];
    updateStatus();
    if (defeated >= enemyLimit) {
      won = true;
      running = false;
      pauseButton.disabled = true;
      startButton.disabled = false;
      startButton.textContent = text("game.restart");
      setMessage(text("ship.win"));
    } else {
      nextEnemyAt = performance.now() + 450;
      setMessage(text("ship.defeat", { count: defeated }));
    }
  }

  function loseLife() {
    lives -= 1;
    playerX = canvas.width / 2;
    enemyShots = [];
    updateStatus();
    if (lives <= 0) {
      gameOver = true;
      running = false;
      pauseButton.disabled = true;
      startButton.disabled = false;
      startButton.textContent = text("game.restart");
      setMessage(text("ship.over"));
    } else {
      setMessage(text("ship.hit", { lives }));
    }
  }

  function updateEnemy(now, delta) {
    if (!enemy) {
      if (now >= nextEnemyAt) spawnEnemy(now);
      return;
    }
    enemy.x += enemy.vx * delta;
    enemy.y += enemy.vy * delta;
    if (enemy.x < enemy.width / 2 || enemy.x > canvas.width - enemy.width / 2) enemy.vx *= -1;
    if (enemy.y > canvas.height * 0.58 || enemy.y < enemy.height / 2 + 12) enemy.vy *= -1;
    if (now >= enemy.nextMoveAt) {
      enemy.vx = (Math.random() * 2 - 1) * (34 + Math.random() * 34);
      enemy.vy = (Math.random() * 2 - 1) * (16 + Math.random() * 22);
      enemy.nextMoveAt = now + 350 + Math.random() * 650;
    }
    if (now >= enemy.nextAttackAt) {
      enemyShots.push({ x: enemy.x, y: enemy.y + enemy.height / 2, width: 5, height: 12, speed: 150 + Math.random() * 70 });
      enemy.nextAttackAt = now + 700 + Math.random() * 1100;
    }
  }

  function update(now, delta) {
    playerX = Math.max(player.width / 2, Math.min(canvas.width - player.width / 2, playerX + moveInput * player.speed * delta));
    if (fireRequested) {
      fire(now);
      fireRequested = false;
    }
    playerShots.forEach((shot) => { shot.y -= shot.speed * delta; });
    enemyShots.forEach((shot) => { shot.y += shot.speed * delta; });
    playerShots = playerShots.filter((shot) => shot.y > -20);
    enemyShots = enemyShots.filter((shot) => shot.y < canvas.height + 20);
    updateEnemy(now, delta);
    if (enemy && playerShots.some((shot) => hit({ x: shot.x, y: shot.y, width: 6, height: 14 }, enemy))) {
      defeatEnemy();
      return;
    }
    if (enemyShots.some((shot) => hit({ x: playerX, y: canvas.height - 28, width: player.width, height: player.height }, shot)) || (enemy && hit({ x: playerX, y: canvas.height - 28, width: player.width, height: player.height }, enemy))) {
      loseLife();
    }
  }

  function draw() {
    context.fillStyle = "#171717";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#666666";
    for (let index = 0; index < 24; index += 1) {
      const x = (index * 83) % canvas.width;
      const y = (index * 47) % (canvas.height - 30);
      context.fillRect(x, y, 2, 2);
    }
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.moveTo(playerX, canvas.height - 44);
    context.lineTo(playerX - player.width / 2, canvas.height - 18);
    context.lineTo(playerX + player.width / 2, canvas.height - 18);
    context.closePath();
    context.fill();
    if (enemy) {
      context.fillStyle = "#9a9a9a";
      context.fillRect(enemy.x - enemy.width / 2, enemy.y - enemy.height / 2, enemy.width, enemy.height);
      context.fillStyle = "#171717";
      context.fillRect(enemy.x - 8, enemy.y - 3, 5, 5);
      context.fillRect(enemy.x + 3, enemy.y - 3, 5, 5);
    }
    context.fillStyle = "#ffffff";
    playerShots.forEach((shot) => context.fillRect(shot.x - 2, shot.y - 7, 4, 14));
    context.fillStyle = "#9a9a9a";
    enemyShots.forEach((shot) => context.fillRect(shot.x - 2, shot.y - 6, 4, 12));
  }

  function gameLoop(now) {
    animationFrame = requestAnimationFrame(gameLoop);
    if (!running || paused || gameOver || won) {
      draw();
      return;
    }
    const delta = Math.min((now - lastFrameAt) / 1000, 0.05);
    lastFrameAt = now;
    update(now, delta);
    draw();
  }

  function setMoveInput(value) {
    moveInput = value;
  }

  document.addEventListener("keydown", (event) => {
    if (["ArrowLeft", "a", "A"].includes(event.key)) { event.preventDefault(); setMoveInput(-1); }
    if (["ArrowRight", "d", "D"].includes(event.key)) { event.preventDefault(); setMoveInput(1); }
    if (event.key === " ") { event.preventDefault(); fireRequested = true; }
    if (event.key === "p" || event.key === "P") { event.preventDefault(); togglePause(); }
  });
  document.addEventListener("keyup", (event) => {
    if (["ArrowLeft", "a", "A", "ArrowRight", "d", "D"].includes(event.key)) setMoveInput(0);
  });
  directionButtons.forEach((button) => {
    button.addEventListener("pointerdown", () => setMoveInput(button.dataset.spaceshipDirection === "left" ? -1 : 1));
    button.addEventListener("pointerup", () => setMoveInput(0));
    button.addEventListener("pointerleave", () => setMoveInput(0));
  });
  fireButtons.forEach((button) => button.addEventListener("click", () => { fireRequested = true; }));
  startButton.addEventListener("click", startGame);
  pauseButton.addEventListener("click", togglePause);
  restartButton.addEventListener("click", restartGame);
  resetState();
})();
