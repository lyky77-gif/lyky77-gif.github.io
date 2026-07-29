(() => {
  const text = (key, values) => window.portfolioText ? window.portfolioText(key, values) : key;
  const canvas = document.querySelector("#game-board");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const scoreElement = document.querySelector("#game-score");
  const highScoreElement = document.querySelector("#game-high-score");
  const livesElement = document.querySelector("#game-lives");
  const levelElement = document.querySelector("#game-level");
  const messageElement = document.querySelector("#game-message");
  const startButton = document.querySelector("#game-start");
  const pauseButton = document.querySelector("#game-pause");
  const restartButton = document.querySelector("#game-restart");
  const directionButtons = document.querySelectorAll("[data-direction]");

  const columns = 24;
  const rows = 18;
  const cellWidth = canvas.width / columns;
  const cellHeight = canvas.height / rows;
  const initialLives = 3;
  const highScoreKey = "portfolio-snake-high-score";
  const directions = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
  };

  let snake;
  let food;
  let direction;
  let queuedDirection;
  let lives;
  let score;
  let highScore = Number(localStorage.getItem(highScoreKey)) || 0;
  let running = false;
  let paused = false;
  let gameOver = false;
  let animationFrame = null;
  let lastStepAt = 0;
  let startedAt = 0;
  let safeTime = 0;
  let totalElapsed = 0;
  let lastFrameAt = 0;
  let level = 1;
  let enemy;
  let enemyHiddenUntil = 0;
  let nextEnemyHideAt = 0;
  let enemyLastStepAt = 0;

  highScoreElement.textContent = highScore;

  function resetState() {
    snake = [
      { x: 11, y: 9 },
      { x: 10, y: 9 },
      { x: 9, y: 9 },
    ];
    food = placeFood();
    enemy = { x: 18, y: 9 };
    enemyHiddenUntil = 0;
    nextEnemyHideAt = performance.now() + 5000;
    enemyLastStepAt = 0;
    direction = directions.right;
    queuedDirection = direction;
    lives = initialLives;
    score = 0;
    running = false;
    paused = false;
    gameOver = false;
    safeTime = 0;
    totalElapsed = 0;
    lastFrameAt = 0;
    level = 1;
    updateStatus();
    draw();
    setMessage(text("snake.ready"));
    pauseButton.disabled = true;
    startButton.disabled = false;
    startButton.textContent = text("game.start");
  }

  function placeFood() {
    let nextFood;
    do {
      nextFood = { x: Math.floor(Math.random() * columns), y: Math.floor(Math.random() * rows) };
    } while (snake && snake.some((segment) => segment.x === nextFood.x && segment.y === nextFood.y));
    return nextFood;
  }

  function updateStatus() {
    scoreElement.textContent = score;
    highScoreElement.textContent = highScore;
    livesElement.textContent = lives;
    levelElement.textContent = level;
  }

  function setMessage(message) {
    messageElement.textContent = message;
  }

  function setDirection(nextDirection) {
    const next = directions[nextDirection];
    if (!next || (next.x === -direction.x && next.y === -direction.y)) return;
    queuedDirection = next;
  }

  function startGame() {
    if (gameOver) resetState();
    running = true;
    paused = false;
    startedAt = performance.now();
    lastStepAt = 0;
    lastFrameAt = startedAt;
    startButton.disabled = true;
    pauseButton.disabled = false;
    pauseButton.textContent = text("game.pause");
    setMessage(text("snake.safe"));
    if (animationFrame === null) animationFrame = requestAnimationFrame(gameLoop);
  }

  function togglePause() {
    if (!running || gameOver) return;
    paused = !paused;
    pauseButton.textContent = paused ? text("game.resume") : text("game.pause");
    setMessage(paused ? text("snake.paused") : text("snake.resume"));
    if (!paused) lastStepAt = performance.now();
  }

  function restartGame() {
    if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    animationFrame = null;
    resetState();
    startGame();
  }

  function hitWall(head) {
    return head.x < 0 || head.x >= columns || head.y < 0 || head.y >= rows;
  }

  function hitSelf(head) {
    return snake.some((segment) => segment.x === head.x && segment.y === head.y);
  }

  function hitEnemy(head) {
    return enemy && head.x === enemy.x && head.y === enemy.y;
  }

  function updateScore(now) {
    if (!startedAt) return;
    score = Math.max(score, Math.floor((safeTime + now - startedAt) / 1000));
    if (score > highScore) {
      highScore = score;
      localStorage.setItem(highScoreKey, String(highScore));
    }
  }

  function step(now) {
    const nextHead = { x: snake[0].x + queuedDirection.x, y: snake[0].y + queuedDirection.y };
    direction = queuedDirection;
    if (hitWall(nextHead) || hitSelf(nextHead) || hitEnemy(nextHead)) {
      loseLife();
      return;
    }

    snake.unshift(nextHead);
    if (nextHead.x === food.x && nextHead.y === food.y) {
      food = placeFood();
      setMessage(text("snake.food"));
    } else {
      snake.pop();
    }
    updateScore(now);
    updateStatus();
  }

  function loseLife() {
    lives -= 1;
    safeTime = 0;
    updateStatus();
    if (lives <= 0) {
      running = false;
      gameOver = true;
      pauseButton.disabled = true;
      startButton.disabled = false;
      startButton.textContent = text("game.restart");
      setMessage(text("snake.over"));
      return;
    }
    snake = [
      { x: 11, y: 9 },
      { x: 10, y: 9 },
      { x: 9, y: 9 },
    ];
    direction = directions.right;
    queuedDirection = direction;
    food = placeFood();
    startedAt = performance.now();
    lastFrameAt = startedAt;
    setMessage(text("snake.collision", { lives }));
  }

  function drawCell(cell, color, radius = 0.2) {
    const x = cell.x * cellWidth;
    const y = cell.y * cellHeight;
    const inset = 1.5;
    const width = cellWidth - inset * 2;
    const height = cellHeight - inset * 2;
    context.fillStyle = color;
    context.beginPath();
    context.roundRect(x + inset, y + inset, width, height, Math.min(width, height) * radius);
    context.fill();
  }

  function draw() {
    context.fillStyle = "#171717";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "rgb(255 255 255 / 8%)";
    for (let x = 1; x < columns; x += 1) {
      context.beginPath();
      context.moveTo(x * cellWidth, 0);
      context.lineTo(x * cellWidth, canvas.height);
      context.stroke();
    }
    for (let y = 1; y < rows; y += 1) {
      context.beginPath();
      context.moveTo(0, y * cellHeight);
      context.lineTo(canvas.width, y * cellHeight);
      context.stroke();
    }
    drawCell(food, "#f5f5f5", 0.5);
    if (enemy && performance.now() >= enemyHiddenUntil) drawCell(enemy, "#9a9a9a", 0.35);
    snake.forEach((segment, index) => drawCell(segment, index === 0 ? "#ffffff" : "#bdbdbd", 0.35));
  }

  function updateEnemy(now) {
    if (now >= nextEnemyHideAt && now >= enemyHiddenUntil) {
      enemyHiddenUntil = now + 1000;
      nextEnemyHideAt = enemyHiddenUntil + 4000 + Math.random() * 3000;
      setMessage("적이 잠시 사라졌습니다. 충돌 판정은 유지됩니다.");
    }
    const enemyStepInterval = Math.max(300, 700 - (level - 1) * 35);
    if (now - enemyLastStepAt < enemyStepInterval) return;
    enemyLastStepAt = now;
    const possibleMoves = Object.values(directions).filter((candidate) => {
      const next = { x: enemy.x + candidate.x, y: enemy.y + candidate.y };
      return !hitWall(next);
    });
    const nextMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
    enemy = { x: enemy.x + nextMove.x, y: enemy.y + nextMove.y };
  }

  function gameLoop(now) {
    animationFrame = requestAnimationFrame(gameLoop);
    if (!running || paused || gameOver) {
      draw();
      return;
    }
    if (!lastFrameAt) lastFrameAt = now;
    const frameDelta = now - lastFrameAt;
    lastFrameAt = now;
    totalElapsed += frameDelta;
    level = Math.floor(totalElapsed / 30000) + 1;
    updateEnemy(now);
    if (!lastStepAt) lastStepAt = now;
    safeTime += now - lastStepAt;
    const stepInterval = Math.max(90, 150 - (level - 1) * 10);
    if (now - lastStepAt >= stepInterval) {
      lastStepAt = now;
      step(now);
    }
    updateScore(now);
    updateStatus();
    draw();
  }

  document.addEventListener("keydown", (event) => {
    const keyMap = { ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down", ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right" };
    if (keyMap[event.key]) {
      event.preventDefault();
      setDirection(keyMap[event.key]);
    }
    if (event.key === " " || event.key === "p" || event.key === "P") {
      event.preventDefault();
      togglePause();
    }
  });

  directionButtons.forEach((button) => button.addEventListener("click", () => setDirection(button.dataset.direction)));
  startButton.addEventListener("click", startGame);
  pauseButton.addEventListener("click", togglePause);
  restartButton.addEventListener("click", restartGame);
  resetState();
})();
