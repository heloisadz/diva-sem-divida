const form = document.getElementById("form");
const botao = document.getElementById("criar");
const erro = document.getElementById("erro");
const google = document.getElementById("google");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const cpf = document.getElementById("cpf");
const nascimento = document.getElementById("nascimento");

// Máscaras
cpf.addEventListener("input", () => {
  cpf.value = cpf.value
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
});

nascimento.addEventListener("input", () => {
  nascimento.value = nascimento.value
    .replace(/\D/g, "")
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d)/, "$1/$2");
});

// Validações
function cpfValido(valor) {
  const n = valor.replace(/\D/g, "");
  if (n.length !== 11 || /^(\d)\1+$/.test(n)) return false;
  for (let t = 9; t < 11; t++) {
    let soma = 0;
    for (let i = 0; i < t; i++) soma += Number(n[i]) * (t + 1 - i);
    if (((soma * 10) % 11) % 10 !== Number(n[t])) return false;
  }
  return true;
}

function dataValida(valor) {
  const m = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return false;
  const [, d, mes, a] = m.map(Number);
  const data = new Date(a, mes - 1, d);
  return (
    data.getFullYear() === a &&
    data.getMonth() === mes - 1 &&
    data.getDate() === d &&
    data <= new Date() &&
    a >= 1900
  );
}

function validar() {
  if (nome.value.trim().split(/\s+/).length < 2) return "Informe nome e sobrenome.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return "Informe um email válido.";
  if (senha.value.length < 6) return "A senha precisa ter ao menos 6 caracteres.";
  if (!cpfValido(cpf.value)) return "CPF inválido.";
  if (!dataValida(nascimento.value)) return "Use a data no formato DD/MM/AAAA.";
  return "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  erro.textContent = "";

  const mensagem = validar();
  if (mensagem) {
    erro.textContent = mensagem;
    return;
  }

  botao.disabled = true;
  try {
    // Troque pelo envio ao seu back-end:
    // const resp = await fetch("/api/cadastro", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     nome: nome.value, email: email.value, senha: senha.value,
    //     cpf: cpf.value, nascimento: nascimento.value,
    //   }),
    // });
    // if (!resp.ok) throw new Error("Não foi possível criar a conta.");
    window.location.href = "login.html";
  } catch (err) {
    erro.textContent = err.message;
  } finally {
    botao.disabled = false;
  }
});

google.addEventListener("click", () => {
  // Aqui entra o login/cadastro com Google.
});