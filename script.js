const ball = document.getElementById('ball');
const BALL_SIZE = 40;

let x = 100;
let y = 100;
let dx = 4;
let dy = 3;

function getViewport() {
  return {
    width: window.innerWidth,
    height: window.innerHeight
  };
}

function update() {
  const { width, height } = getViewport();
  const maxX = width - BALL_SIZE;
  const maxY = height - BALL_SIZE;

  x += dx;
  y += dy;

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

window.addEventListener('resize', () => {
  const { width, height } = getViewport();
  if (x > width - BALL_SIZE) x = width - BALL_SIZE;
  if (y > height - BALL_SIZE) y = height - BALL_SIZE;
  if (x < 0) x = 0;
  if (y < 0) y = 0;
});

update();
