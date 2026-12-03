// parte pra ter um scroll suave ate a seção de recursos quando clica no botao
const botaoInformacoes = document.getElementById("btn-recursos");
const secaoInformacoes = document.getElementById("informacoes");

botaoInformacoes.addEventListener("click", function (){
  secaoInformacoes.scrollIntoView({ behavior: "smooth" });
});

// contador dos números
const contadores = document.querySelectorAll(".numeros-valor");

function animarContador(elemento){
  const valorFinal = Number(elemento.dataset.valor);
  const prefixo = elemento.dataset.prefixo || "";
  const sufixo = elemento.dataset.sufixo || "";
  let valorAtual = 0;

  const intervalo = setInterval(function (){
    valorAtual++;
    elemento.textContent = prefixo + valorAtual + sufixo;

    if (valorAtual >= valorFinal){
      clearInterval(intervalo);
    }
  }, 100);
}

// pra começar a contagem quando a secao aparecer na tela
const secaoNumeros = document.querySelector(".numeros");
let execucaoAnimacao = false;

window.addEventListener("scroll", function (){
  const posicao = secaoNumeros.getBoundingClientRect().top;

  if (posicao < window.innerHeight && !execucaoAnimacao){
    execucaoAnimacao = true;
    contadores.forEach(animarContador);
  }
});