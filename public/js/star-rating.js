// Самодельный контрол: Star Rating
// Работает так: создаём 5 спанов со звёздами.
// На mouseover подсвечиваем все до наведённой, на mouseout — сбрасываем до текущего значения,
// на click — устанавливаем значение.
function createStarRating(container, initialValue = 0, max = 5) {
  let value = initialValue;
  let hover = -1;

  function render() {
    container.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'star-rating';

    for (let i = 1; i <= max; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      star.textContent = '★';
      const active = (hover >= 0 ? i <= hover : i <= value);
      if (active) star.classList.add('active');

      star.addEventListener('mouseover', () => { hover = i; render(); });
      star.addEventListener('mouseout', () => { hover = -1; render(); });
      star.addEventListener('click', () => {
        value = i;
        container.dispatchEvent(new CustomEvent('rating-change', { detail: { value } }));
        render();
      });

      wrapper.appendChild(star);
    }

    const label = document.createElement('span');
    label.className = 'rating-label';
    label.textContent = ' ' + value + ' / ' + max;
    wrapper.appendChild(label);

    container.appendChild(wrapper);
  }

  render();

  return {
    getValue: () => value,
    setValue: (v) => { value = Math.max(0, Math.min(max, v)); render(); }
  };
}

// Инициализация на странице
const starRoot = document.getElementById('star-root');
if (starRoot) {
  const rating = createStarRating(starRoot, 0, 5);
  starRoot.addEventListener('rating-change', (e) => {
    console.log('Пользователь поставил оценку:', e.detail.value);
    // Здесь можно отправить на сервер при необходимости
  });
}