
// ハンバーガーメニューの制御
const hamburger = document.querySelector('.c-hamburger');
const mainNav = document.querySelector('#main-nav');
const header = document.querySelector('.l-header');
const backgroud = document.querySelector('.l-header::after');
const body = document.body;

hamburger.addEventListener('click', function() {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    const headerClose = function() {
        header.style.height = 'auto'
        mainNav.style.display = 'none'
    }
    
    // ハンバーガーボタンの状態を切り替え
    this.setAttribute('aria-expanded', !isExpanded);
    
    // ナビゲーションメニューの表示/非表示を切り替え
    if (isExpanded) {
        mainNav.classList.remove('is-open');
        body.style.overflow = '';
        setTimeout(headerClose, 1002);
    } else {
        mainNav.classList.add('is-open');
        body.style.overflow = 'hidden';
        clearTimeout(headerClose);
        header.style.height = '100%';
        mainNav.style.display = 'block'
    }
});

// メニュー項目をクリックした時にメニューを閉じる
const menuItems = document.querySelectorAll('.c-main-nav__item a');
menuItems.forEach(item => {
    item.addEventListener('click', function() {
        hamburger.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('is-open');
        body.style.overflow = '';
        header.style.height = 'auto';
    });
});

// ウィンドウリサイズ時にメニューを閉じる
window.addEventListener('resize', function() {
    if (window.innerWidth > 1080) {
        hamburger.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('is-open');
        body.style.overflow = '';
        header.style.height = 'auto';
    }
});