document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');

  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('show');
    }, index * 100); // anima um card por vez, com delay de 100ms
  });
});













