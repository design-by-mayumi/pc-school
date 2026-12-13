const icon = document.querySelector('.menu-icon')
const menu = document.querySelector('.js-menu')
if (icon && menu) {
  const toggleMenu = () => {
    menu.classList.toggle('show');
  };
  icon.addEventListener('click', toggleMenu);
}

const wrapper = document.querySelector('.main-wrapper');
const navLinks = document.querySelectorAll('.js-menu a, .background-nav a');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    // ページ内リンク（#で始まるもの）かチェック
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target && wrapper) {
        // メニューが開いている場合は閉じる
        if (menu && menu.classList.contains('show')) {
          menu.classList.remove('show');
        }

        // wrapper内でのターゲットの位置を計算し、上部から80px引く
        const targetPosition = target.offsetTop - 80;

        wrapper.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});
/* 講師紹介の横スクロール位置と操作を同期 */
const teachers = document.querySelector('.teacher-line');
if (teachers) {
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.className = 'teacher-slider';
  slider.setAttribute('aria-label', '講師紹介の横スクロール位置');
  slider.min = '0';
  slider.step = '1';
  slider.hidden = true;
  teachers.after(slider);
  const sync = () => { slider.value = String(Math.round(teachers.scrollLeft)); };
  const measure = () => {
    const limit = Math.max(0, teachers.scrollWidth - teachers.clientWidth);
    slider.max = String(limit);
    slider.hidden = limit === 0;
    teachers.classList.toggle('with-slider', limit > 0);
    sync();
  };
  slider.addEventListener('input', () => { teachers.scrollLeft = slider.valueAsNumber; });
  teachers.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(teachers);
  measure();
}
