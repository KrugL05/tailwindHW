const fav1 = document.getElementById('fav1');
const fav2 = document.getElementById('fav2');
const searchLabel = document.getElementById('searchLabel');
const svgContainer = document.getElementById('svgContainer');
const overlay = document.getElementById('overlay');
const burger = document.getElementById('burgerBtn');
const close = document.getElementById('svgBurgerClose');

fav1.addEventListener('click', function () {
    fav1.classList.toggle('favorited');
    fav2.classList.toggle('favorited');
})

fav2.addEventListener('click', function () {
    fav2.classList.toggle('favorited');
    fav1.classList.toggle('favorited');
})

searchLabel.addEventListener('focus', () => svgContainer.classList.add('hidden'))
searchLabel.addEventListener('blur', () => svgContainer.classList.remove('hidden'))

burger.addEventListener('click', () => {
    overlay.classList.toggle('hidden');
})

close.addEventListener('click', () => {
    overlay.classList.toggle('hidden');
})

overlay.addEventListener('click', () => {
    overlay.classList.toggle('hidden');
})

