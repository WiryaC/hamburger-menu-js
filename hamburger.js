const hamburger = document.querySelector('.hamburger-icon');
const sIcon = document.querySelectorAll('span');
const mDropdown = document.querySelector('.dropdown')

let kosong = true;

hamburger.addEventListener('click', () => {
  sIcon[0].classList.toggle('active');
  sIcon[1].classList.toggle('active');
  sIcon[2].classList.toggle('active');
  mDropdown.classList.toggle('active')
});
