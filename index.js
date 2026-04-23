let n = 0;

const rots = [-28, 16, -9, 23, -38, 32, -14, 26];

function pop(cell) {
  if (cell.classList.contains('done')) return;

  const scene = document.getElementById('scene');
  const sr = scene.getBoundingClientRect();
  const pill = cell.querySelector('.pill');
  const pr = pill.getBoundingClientRect();
  const sx = pr.left - sr.left;
  const sy = pr.top - sr.top;

  pill.style.transition = 'transform 0.1s cubic-bezier(.2,.8,.4,1), opacity 0.07s 0.1s';
  pill.style.transform = 'scale(1.18) translateY(-10px)';
  setTimeout(() => { pill.style.opacity = '0'; }, 105);

  setTimeout(() => {
    cell.classList.add('done');

    const landY = 560 + Math.random() * 60;
    const dy = landY - sy - 18;
    const rot = rots[n % rots.length] + (Math.random() > 0.5 ? 1 : -1) * (200 + Math.random() * 120);
    const popH = 14;
    const gy = ft => Math.round((dy + popH) * ft * ft - popH);

    const fp = document.createElement('div');
    fp.className = 'falling-pill';
    fp.style.left = sx + 'px';
    fp.style.top = sy + 'px';
    scene.appendChild(fp);

    fp.animate([
      { transform: `translateY(-${popH}px) rotate(0deg)`,                    opacity: 1,    offset: 0    },
      { transform: `translateY(-${popH + 4}px) rotate(-2deg)`,               opacity: 1,    offset: 0.05 },
      { transform: `translateY(${gy(0.16)}px) rotate(${~~(rot * 0.16)}deg)`, opacity: 1,    offset: 0.18 },
      { transform: `translateY(${gy(0.33)}px) rotate(${~~(rot * 0.33)}deg)`, opacity: 1,    offset: 0.32 },
      { transform: `translateY(${gy(0.55)}px) rotate(${~~(rot * 0.55)}deg)`, opacity: 1,    offset: 0.50 },
      { transform: `translateY(${gy(0.73)}px) rotate(${~~(rot * 0.73)}deg)`, opacity: 1,    offset: 0.65 },
      { transform: `translateY(${gy(0.92)}px) rotate(${~~(rot * 0.92)}deg)`, opacity: 1,    offset: 0.80 },
      { transform: `translateY(${dy + 8}px) rotate(${rot}deg)`,              opacity: 1,    offset: 0.87 },
      { transform: `translateY(${dy - 5}px) rotate(${rot + 4}deg)`,          opacity: 0.97, offset: 0.93 },
      { transform: `translateY(${dy + 1}px) rotate(${rot + 1}deg)`,          opacity: 0.95, offset: 0.97 },
      { transform: `translateY(${dy}px) rotate(${rot}deg)`,                  opacity: 0.93, offset: 1    }
    ], { duration: 900, fill: 'forwards', easing: 'linear' });

    n++;
    document.getElementById('counter').textContent = `${n} / 8`;
    if (n >= 8) setTimeout(() => document.getElementById('done-msg').classList.add('show'), 1000);
  }, 135);
}
