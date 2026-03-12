const titulo = document.getElementById('titulo');
const btnMudar = document.getElementById('btnMudar');

btnMudar.addEventListener('click', () => {
    
    titulo.innerText = "Texto alterado com JavaScript!";
    
    titulo.classList.add('text-primary', 'fw-bold');
});