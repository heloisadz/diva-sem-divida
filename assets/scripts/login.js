
const form = document.getElementById('form');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const botao = document.getElementById('acessar');
const erro = document.getElementById('erro');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    erro.textContent = '';

    if (!email.value.trim() || !email.checkValidity()) {
        erro.textContent = 'Digite um e-mail válido.';
        email.focus();
        return;
    }

    if (!senha.value.trim()) {
        erro.textContent = 'Digite sua senha.';
        senha.focus();
        return;
    }

    botao.disabled = true;
    botao.textContent = 'Entrando...';

    // Redireciona para a tela inicial
    window.location.href = '../pages/tela-inicial.html';
});

document.getElementById('google').addEventListener('click', () => {
    alert('Login com Google indisponível nesta demonstração.');
});
