document.addEventListener('DOMContentLoaded', () => {
    // Clock
    function updateClock() {
        const now = new Date();
        const days = ['일', '월', '화', '수', '목', '금', '토'];
        const day = days[now.getDay()];
        
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const date = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        const timeString = `${year}.${month}.${date} (${day}) ${hours}:${minutes}:${seconds}`;
        
        const clockElement = document.getElementById('clock');
        if (clockElement) {
            clockElement.textContent = timeString;
        }
    }

    setInterval(updateClock, 1000);
    updateClock();

    // Sticky Navbar
    const headerContainer = document.querySelector('.header-container');
    const navHeight = headerContainer.offsetHeight;

    window.addEventListener('scroll', () => {
        if (window.scrollY > navHeight) {
            headerContainer.classList.add('sticky');
        } else {
            headerContainer.classList.remove('sticky');
        }
    });

    // Mobile Drawer
    const drawer = document.getElementById('drawer');
    const openBtn = document.getElementById('burger');
    const closeBtn = document.getElementById('closeDrawer');

    function openDrawer(){
        if(drawer) drawer.classList.add('open');
    }
    function closeDrawer(){
        if(drawer) drawer.classList.remove('open');
    }

    if(openBtn) openBtn.addEventListener('click', openDrawer);
    if(closeBtn) closeBtn.addEventListener('click', closeDrawer);

    if(drawer) {
        drawer.addEventListener('click', (e) => {
            if (e.target === drawer) closeDrawer();
        });

        drawer.querySelectorAll('[data-close]').forEach(el => {
            el.addEventListener('click', () => closeDrawer());
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
            closeDrawer();
        }
    });
});