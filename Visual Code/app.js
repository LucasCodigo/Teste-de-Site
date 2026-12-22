const menu = document.querySelector('#menu-telefone')
const menuLinks = document.querySelector('.navegador__menu')

menu.addEventListener('click', function(){
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
});