const name = 'jc';
const hour = new Date().getHours();
const greeting = document.querySelector('#greeting');
const countBox = document.querySelector('#count');
const helloButton = document.querySelector('#hello-button');
const darkButton = document.querySelector('#dark-button');
const menuButton = document.querySelector('#menu-button');
const dropdownMenu = document.querySelector('#dropdown-menu');
let count = 0;

function greet(name) {
  return `안녕하세요, ${name}님!`;
}

function hello(hour) {
  if (hour >= 12) {
    return '좋은 오후입니다.';
  } else {
    return '좋은 아침입니다.';
  }
}

function countUp() {
  count = count + 1;
  if (countBox) {
    countBox.textContent = `클릭 ${count}회`;
  }
}

if (greeting) {
  greeting.textContent = `${greet(name)} ${hello(hour)}`;
}

if (helloButton && greeting) {
  helloButton.addEventListener('click', function () {
    greeting.textContent = '반갑습니다. 오늘도 좋은 하루 되세요.';
    countUp();
  });
}

if (darkButton) {
  darkButton.addEventListener('click', function () {
    const dark = document.body.classList.toggle('w3-dark-grey');
    document.body.classList.toggle('w3-light-grey', !dark);
    const cards = document.querySelectorAll('main .w3-card');
    for (let i = 0; i < cards.length; i++) {
      cards[i].classList.toggle('w3-white', !dark);
    }
    darkButton.setAttribute('aria-pressed', dark);
    countUp();
  });
}

if (menuButton && dropdownMenu) {
  menuButton.addEventListener('click', function () {
    const isClosed = dropdownMenu.classList.toggle('w3-hide');
    menuButton.setAttribute('aria-expanded', !isClosed);
  });
}