const comentario = document.getElementById('comentario')
const caixa = document.getElementById('caixa')

comentario.addEventListener('click', function() {
    caixa.classList.toggle('mudar');
})