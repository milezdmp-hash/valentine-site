const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

if (yesBtn) {
  yesBtn.addEventListener('click', () => {
    window.location.href = 'yes.html';
  });
}

function moveNo() {
  if (!noBtn) return;

  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
