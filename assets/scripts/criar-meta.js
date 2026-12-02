const btnOutro = document.getElementById("btn-outro");
const btnOcultas = document.getElementById("btn-ocultas");
const areaOcultas = document.getElementById("area-categorias-ocultas");
const btnModoExclusao = document.getElementById("btn-modo-exclusao");

const modalFundo = document.getElementById("fundo-modal");
const fecharModal = document.getElementById("fechar-modal");
const nomeCategoria = document.getElementById("nome-categoria");
const seletorIcones = document.getElementById("seletor-icones");
const btnCriarCategoria = document.getElementById("btn-criar-categoria");
const mensagemModal = document.getElementById("mensagem-modal");

const listaPersonalizadas = document.getElementById("lista-personalizadas");
const blocoPersonalizadas = document.getElementById("bloco-personalizadas");

let categoriaSelecionada = null;
let categoriasPersonalizadas = [];

/* Ícone escolhido */
let iconeEscolhido = {
    colorido: "../images/img/petcor.png",
    cinza: "../images/img/pet.png",
    cor: "#FFC098"
};

/* Cores dos ícones */
const coresPorIcone = {
    "../images/img/petcor.png": "#FFC098",
    "../images/img/naturezacor.png": "#72FF6A",
    "../images/img/vestuariocor.png": "#FF93DD",
    "../images/img/musicacor.png": "#FF8585",
    "../images/img/tecnologiacor.png": "#AF83FF",
    "../images/img/familiacor.png": "#FFE34E",
    "../images/img/jogoscor.png": "#50BBFF",
    "../images/img/empregocor.png": "#CF8165"
};

/* Abrir e fechar pop-up */
function abrirModal() {
    modalFundo.hidden = false;
    nomeCategoria.value = "";
    mensagemModal.textContent = "";
    selecionarIconePadrao();
    nomeCategoria.focus();
}

function fecharPopup() {
    modalFundo.hidden = true;
    mensagemModal.textContent = "";
}

btnOutro.addEventListener("click", abrirModal);
fecharModal.addEventListener("click", fecharPopup);

modalFundo.addEventListener("click", (evento) => {
    if (evento.target === modalFundo) {
        fecharPopup();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !modalFundo.hidden) {
        fecharPopup();
    }
});

/* Selecionar os ícones do pop-up */
function selecionarIconePadrao() {
    const primeiroBotao = seletorIcones.querySelector(".icone-opcao");

    if (primeiroBotao) {
        primeiroBotao.click();
    }
}

seletorIcones.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".icone-opcao");

    if (!botao) return;

    document.querySelectorAll(".icone-opcao").forEach((item) => {
        item.classList.remove("selecionado");
        item.setAttribute("aria-pressed", "false");
    });

    botao.classList.add("selecionado");
    botao.setAttribute("aria-pressed", "true");

    iconeEscolhido.colorido = botao.dataset.imagem;
    iconeEscolhido.cinza = botao.dataset.cinza;
    iconeEscolhido.cor = botao.dataset.cor;
});

/* Mostrar e ocultar as categorias criadas */
btnOcultas.addEventListener("click", () => {
    const vaiAbrir = areaOcultas.hidden;

    areaOcultas.hidden = !vaiAbrir;
    btnOcultas.setAttribute("aria-expanded", String(vaiAbrir));

    btnOcultas.textContent = vaiAbrir
        ? "*Ocultar categorias"
        : "*Visualizar categorias ocultas";
});

/* Ativar e desativar o modo de exclusão */
btnModoExclusao.addEventListener("click", () => {
    if (categoriasPersonalizadas.length === 0) {
        alert("Você ainda não criou categorias personalizadas para apagar.");
        return;
    }

    const modoAtivo = areaOcultas.classList.toggle("modo-exclusao");

    btnModoExclusao.setAttribute("aria-pressed", String(modoAtivo));

    btnModoExclusao.querySelector("span").textContent = modoAtivo
        ? "Cancelar exclusão"
        : "Apagar Categoria";
});

/* Selecionar categoria */
function selecionarCategoria(botao) {
    document.querySelectorAll(".categoria").forEach((categoria) => {
        categoria.classList.remove("selecionada");
        categoria.setAttribute("aria-pressed", "false");
    });

    botao.classList.add("selecionada");
    botao.setAttribute("aria-pressed", "true");

    categoriaSelecionada = botao.dataset.categoria;
}

document.addEventListener("click", (evento) => {
    const botaoCategoria = evento.target.closest(".categoria");

    if (!botaoCategoria || botaoCategoria.id === "btn-outro") return;

    selecionarCategoria(botaoCategoria);
});

/* Criar nova categoria */
function criarCategoria() {
    const nome = nomeCategoria.value.trim();

    if (nome === "") {
        mensagemModal.textContent = "Digite um nome para a categoria.";
        nomeCategoria.focus();
        return;
    }

    const nomeRepetido = [
        ...document.querySelectorAll(".categoria")
    ].some((botao) =>
        botao.dataset.categoria.toLowerCase() === nome.toLowerCase()
    );

    if (nomeRepetido) {
        mensagemModal.textContent = "Essa categoria já existe.";
        nomeCategoria.focus();
        return;
    }

    const novaCategoria = {
        id: Date.now(),
        nome: nome,
        colorido: iconeEscolhido.colorido,
        cinza: iconeEscolhido.cinza,
        cor: iconeEscolhido.cor
    };

    categoriasPersonalizadas.push(novaCategoria);

    renderizarCategoriasPersonalizadas();

    areaOcultas.hidden = false;
    btnOcultas.setAttribute("aria-expanded", "true");
    btnOcultas.textContent = "*Ocultar categorias";

    fecharPopup();
}

btnCriarCategoria.addEventListener("click", criarCategoria);

nomeCategoria.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        evento.preventDefault();
        criarCategoria();
    }
});

/* Exibir categorias criadas */
function renderizarCategoriasPersonalizadas() {
    listaPersonalizadas.innerHTML = "";

    blocoPersonalizadas.hidden =
        categoriasPersonalizadas.length === 0;

    categoriasPersonalizadas.forEach((categoria) => {
        const linha = document.createElement("div");
        linha.className = "linha-personalizada";

        const botaoCategoria = document.createElement("button");

        botaoCategoria.type = "button";
        botaoCategoria.className = "categoria";
        botaoCategoria.dataset.categoria = categoria.nome;
        botaoCategoria.setAttribute("aria-pressed", "false");

        /* Aplica a cor correspondente ao ícone */
        botaoCategoria.style.setProperty(
            "--cor-categoria",
            categoria.cor ||
            coresPorIcone[categoria.colorido] ||
            "#FFC098"
        );

        /* Imagem cinza */
        const imagemCinza = document.createElement("img");

        imagemCinza.src = categoria.cinza;
        imagemCinza.className = "icone-cinza";
        imagemCinza.alt = "";

        /* Imagem colorida */
        const imagemColorida = document.createElement("img");

        imagemColorida.src = categoria.colorido;
        imagemColorida.className = "icone-cor";
        imagemColorida.alt = "";

        const texto = document.createElement("span");
        texto.textContent = categoria.nome;

        botaoCategoria.append(
            imagemCinza,
            imagemColorida,
            texto
        );

        /* Botão para apagar categoria */
        const botaoApagar = document.createElement("button");

        botaoApagar.type = "button";
        botaoApagar.className = "btn-apagar-categoria";
        botaoApagar.setAttribute(
            "aria-label",
            `Apagar categoria ${categoria.nome}`
        );

        botaoApagar.dataset.id = categoria.id;

        const imagemLixeira = document.createElement("img");

        imagemLixeira.src = "../images/img/lixeira.png";
        imagemLixeira.alt = "";

        const textoApagar = document.createElement("span");
        textoApagar.textContent = "Apagar Categoria";

        botaoApagar.append(imagemLixeira, textoApagar);

        linha.append(botaoCategoria, botaoApagar);

        listaPersonalizadas.appendChild(linha);
    });
}

listaPersonalizadas.addEventListener("click", (evento) => {
    const botaoApagar = evento.target.closest(".btn-apagar-categoria");

    if (!botaoApagar) return;

    apagarCategoria(botaoApagar.dataset.id);
});

/* Apagar categoria */
function apagarCategoria(id) {
    const categoria = categoriasPersonalizadas.find(
        (item) => String(item.id) === String(id)
    );

    if (!categoria) return;

    const confirmar = confirm(
        `Deseja apagar a categoria "${categoria.nome}"?`
    );

    if (!confirmar) return;

    /* Remove a categoria da lista */
    categoriasPersonalizadas = categoriasPersonalizadas.filter(
        (item) => String(item.id) !== String(id)
    );

    /* Verifica se a categoria apagada estava selecionada */
    if (categoriaSelecionada === categoria.nome) {
        categoriaSelecionada = null;
    }

    /* Atualiza a exibição das categorias na tela */
    renderizarCategoriasPersonalizadas();

    if (categoriasPersonalizadas.length === 0) {
        areaOcultas.classList.remove("modo-exclusao");
        btnModoExclusao.setAttribute("aria-pressed", "false");
        btnModoExclusao.querySelector("span").textContent = "Apagar Categoria";
    }
}

/* Envio da nova meta criada */
document.getElementById("form-meta").addEventListener(
    "submit",
    (evento) => {
        evento.preventDefault();

        if (!categoriaSelecionada) {
            alert("Selecione uma categoria para sua meta.");
            return;
        }

        const meta = {
            nome: document.getElementById("nome-meta").value.trim(),
            categoria: categoriaSelecionada,
            valorObjetivo: document.getElementById("valor-objetivo").value,
            valorArmazenado: document.getElementById("valor-armazenado").value,
            dataLimite: document.getElementById("data-limite").value,
            aporteMensal: document.getElementById("aporte-mensal").value
        };

        /* Mostra os dados preenchidos, pois ainda não existe a tela de todas as metas */
        alert(
            "Meta preenchida!\n\n" +
            "Nome: " + meta.nome + "\n" +
            "Categoria: " + meta.categoria + "\n" +
            "Valor objetivo: " + meta.valorObjetivo + "\n" +
            "Valor armazenado: " + meta.valorArmazenado + "\n" +
            "Data limite: " + meta.dataLimite + "\n" +
            "Aporte mensal: " + meta.aporteMensal
        );
    }
);

/* Exibe as categorias ao abrir a página */
renderizarCategoriasPersonalizadas();