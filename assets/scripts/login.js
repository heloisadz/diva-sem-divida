    const form = document.getElementById('form');
    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    const botao = document.getElementById('acessar');
    const erro = document.getElementById('erro');
 
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      erro.textContent = '';
 
      if (!email.value.trim() || !email.checkValidity()) {
        erro.textContent = 'Digite um e-mail válido.';
        email.focus();
        return;
      }
      if (!senha.value) {
        erro.textContent = 'Digite sua senha.';
        senha.focus();
        return;
      }
 
      botao.disabled = true;
      botao.textContent = 'Entrando...';
      try {
        // Troque pela URL do seu back-end:
        const resp = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.value.trim(), senha: senha.value })
        });
        if (!resp.ok) throw new Error();
        window.location.href = '/painel';
      } catch {
        erro.textContent = 'Não foi possível entrar. Confira o e-mail e a senha.';
      } finally {
        botao.disabled = false;
        botao.textContent = 'Acessar';
      }
    });
 
    document.getElementById('google').addEventListener('click', () => {
      // Aqui entra o fluxo de login com Google (OAuth) do seu projeto.
      alert('Configure o login com Google (OAuth) no seu back-end.');
    });