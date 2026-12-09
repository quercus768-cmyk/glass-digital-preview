document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const track = gallery.querySelector('.gallery-track');
  const cards = [...track.children];
  const controls = gallery.querySelector('.gallery-controls');
  const [prev, next] = controls.querySelectorAll('button');
  const count = controls.querySelector('span');
  function update() {
    const max = track.scrollWidth - track.clientWidth;
    const first = cards.findIndex(card => card.offsetLeft + card.offsetWidth > track.scrollLeft + track.offsetLeft + 2);
    const visible = cards.filter(card => card.offsetLeft < track.scrollLeft + track.offsetLeft + track.clientWidth - 2 && card.offsetLeft + card.offsetWidth > track.scrollLeft + track.offsetLeft + 2).length;
    controls.hidden = max < 2;
    prev.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= max - 2;
    count.textContent = `${Math.max(0, first) + 1}–${Math.min(cards.length, Math.max(0, first) + visible)} / ${cards.length}`;
  }
  function move(direction) {
    const step = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({left: direction * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, {passive:true});
  new ResizeObserver(update).observe(track);
  update();
});
document.querySelectorAll('[data-slides]').forEach(gallery => {
  const slides = [...gallery.querySelectorAll('.slides img')];
  const [prev, next] = gallery.querySelectorAll('button');
  const count = gallery.querySelector('.slide-controls span');
  let index = 1;
  function update() {
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    count.textContent = `${index + 1} / ${slides.length}`;
  }
  prev.addEventListener('click', () => {if(index > 0) {index--;update();}});
  next.addEventListener('click', () => {if(index < slides.length - 1) {index++;update();}});
  let startX, startY;
  gallery.querySelector('.slides').addEventListener('touchstart', e => {startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;}, {passive:true});
  gallery.querySelector('.slides').addEventListener('touchend', e => {const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)){if(dx<0)next.click();else prev.click();}}, {passive:true});
  update();
});
