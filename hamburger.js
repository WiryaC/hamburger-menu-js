const hamburger = document.querySelector('#hamburger');
const garis1 = document.querySelector('#garis1');
const garis2 = document.querySelector('#garis2');
const garis3 = document.querySelector('#garis3');
const mDropdown = document.querySelector('#dropdown');

hamburger.addEventListener('click', () => {
 // garis1.classList.toggle('transition')
  garis1.classList.toggle('rotate-45')
  garis1.classList.toggle('-translate-y-[1px]')
  garis1.classList.toggle('origin-top-left')
  garis1.classList.toggle('bg-slate-500')
  
  garis2.classList.toggle('opacity-0')
  
 // garis3.classList.toggle('transition')
  garis3.classList.toggle('-rotate-45')
  garis3.classList.toggle('translate-y-[2px]')
  garis3.classList.toggle('origin-bottom-left')
  garis3.classList.toggle('bg-slate-500')
  
  mDropdown.classList.toggle('opacity-1')
  mDropdown.classList.toggle('-translate-x-1')
  mDropdown.classList.toggle('translate-y-2')
  
});


