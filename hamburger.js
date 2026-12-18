const hamburger = document.querySelector('.hamburger-icon');
const sIcon = document.querySelectorAll('span')

hamburger.addEventListener('click', () => {
  sIcon[0].classList.toggle('active');
  sIcon[1].classList.toggle('active');
  sIcon[2].classList.toggle('active');
  
  
});
