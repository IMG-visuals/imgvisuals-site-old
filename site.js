{
  // mobile menu
  const burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
  burger?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  nav?.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('open'); });

  // sliders: arrows scroll the slider that follows them in the same section
  document.querySelectorAll('.arrows').forEach(a => {
    const slider = a.closest('section').querySelector('.slider');
    a.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !slider) return;
      const step = slider.firstElementChild ? slider.firstElementChild.getBoundingClientRect().width + 20 : 300;
      slider.scrollBy({ left: step * +b.dataset.dir, behavior: 'smooth' });
    });
  });

  // portfolio tabs
  const tabs = document.querySelector('.tabs');
  tabs?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    tabs.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const all = b === tabs.firstElementChild;
    document.querySelectorAll('.grid .item').forEach(it => { it.hidden = !all && it.dataset.tab !== b.dataset.tab; });
  });

  // videos: if the host can't stream a file directly, load it whole as a blob and retry;
  // show a grey placeholder only if that fails too
  const placeholder = v => {
    const d = document.createElement('div');
    d.className = 'vmissing'; d.textContent = 'Video: ' + v.dataset.name;
    v.replaceWith(d);
  };
  const retry = v => {
    if (v.dataset.retried) return placeholder(v);
    v.dataset.retried = 1;
    fetch(v.getAttribute('src')).then(r => { if (!r.ok) throw 0; return r.blob(); })
      .then(b => { v.src = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'video/mp4' })); if (v.autoplay) v.play().catch(() => {}); })
      .catch(() => placeholder(v));
  };
  document.querySelectorAll('video').forEach(v => {
    v.addEventListener('error', () => retry(v));
    if (v.error) retry(v);
  });

  // hide the sticky mobile CTA where another booking button is on screen
  const bar = document.querySelector('.mcta');
  if (bar && 'IntersectionObserver' in window) {
    const seen = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
      bar.classList.toggle('hide', seen.size > 0);
    });
    document.querySelectorAll('.hero, .price, .cform, .closing, .ftr').forEach(el => io.observe(el));
  }
}
