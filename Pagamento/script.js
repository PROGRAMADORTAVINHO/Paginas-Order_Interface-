// Faz o click na div selecionar o radio automaticamente
document.querySelectorAll('.method').forEach(method => {
    method.addEventListener('click', function(e) {
        // Previna conflitos caso o usuário clique direto no radio (não dispara duas vezes)
        if (e.target.tagName.toLowerCase() !== 'input') {
            // Marca o input radio dentro da div clicada
            this.querySelector('input[type="radio"]').checked = true;
            // Destaca visualmente a seleção (aplique a classe .selected para CSS se desejar)
            document.querySelectorAll('.method').forEach(m => m.classList.remove('selected'));
            this.classList.add('selected');
        }
    });
});
