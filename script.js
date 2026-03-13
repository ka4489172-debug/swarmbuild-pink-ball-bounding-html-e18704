const ball = document.getElementById('ball');
const BALL_SIZE = 50;

let x = 100;
let y = 100;
let dx = 4;
let dy = 3;

function getViewportWidth() {
  return window.innerWidth;
}

function getViewportHeight() {
  return window.innerHeight;
}

function update() {
  x += dx;
  y += dy;

  const maxX = getViewportWidth() - BALL_SIZE;
  const maxY = getViewportHeight() - BALL_SIZE;

  if (x <= 0) {
    x = 0;
    dx = Math.abs(dx);
  } else if (x >= maxX) {
    x = maxX;
    dx = -Math.abs(dx);
  }

  if (y <= 0) {
    y = 0;
    dy = Math.abs(dy);
  } else if (y >= maxY) {
    y = maxY;
    dy = -Math.abs(dy);
  }

  ball.style.left = x + 'px';
  ball.style.top = y + 'px';

  requestAnimationFrame(update);
}

window.addEventListener('resize', function () {
  const maxX = getViewportWidth() - BALL_SIZE;
  const maxY = getViewportHeight() - BALL_SIZE;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;
});

requestAnimationFrame(update);
