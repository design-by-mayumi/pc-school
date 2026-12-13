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