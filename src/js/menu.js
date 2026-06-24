const botaoMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu-nav');
const linksMenu = document.querySelectorAll('.menu__link');

botaoMenu.addEventListener('click', function () {
    menu.classList.toggle('ativo');

    const menuAberto = menu.classList.contains('ativo');

    botaoMenu.innerHTML = menuAberto ? '✕' : '☰';
    botaoMenu.setAttribute('aria-expanded', menuAberto);
});

linksMenu.forEach(function (link) {
    link.addEventListener('click', function () {
        menu.classList.remove('ativo');
        botaoMenu.innerHTML = '☰';
        botaoMenu.setAttribute('aria-expanded', 'false');
    });
});
