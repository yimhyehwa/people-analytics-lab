(() => {
  'use strict';
  const player = document.querySelector('.pal-player video');
  const buttons = Array.from(document.querySelectorAll('.pal-part'));
  if (player) buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    player.pause();
    player.src = button.dataset.src;
    player.poster = button.dataset.poster;
    player.setAttribute('aria-label', button.dataset.title);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    player.load();
  }));
  document.querySelectorAll('.pal-question').forEach(question => {
    question.addEventListener('change', event => {
      if (!event.target.matches('input[type=radio]')) return;
      question.querySelector('.pal-feedback').textContent = event.target.value === question.dataset.answer ? '정답입니다. 해설도 함께 확인해 보세요.' : '해설을 읽고 다시 생각해 보세요.';
      question.querySelector('details').open = true;
    });
  });
})();
