const cambiarh1 = document.querySelector('h1');
cambiarh1.textContent = "Adios Mundo Cruel";

const h2s = document.querySelector('h2'); 
h2s.style.color = "orange"

const h3 = document.querySelector('h3');
h3.addEventListener('click', () => {
  h3.style.color = 'brown'; 
});