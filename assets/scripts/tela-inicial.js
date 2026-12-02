/* ==========================================================
   Gráficos da Tela Inicial (Chart.js)
   Os valores abaixo são fictícios, só para demonstração.
   Para usar dados reais, troque os arrays "data".
   ========================================================== */

const COR = {
  rosa: "#ff1986",
  roxo: "#873cff",
  azul: "#3d5afe",
  amarelo: "#fbc02d",
  marinho: "#282766",
};

const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

Chart.defaults.font.family = '"Lexend", system-ui, sans-serif';
Chart.defaults.font.size = 10;
Chart.defaults.animation = reduzirMovimento ? false : { duration: 1400, easing: "easeOutQuart" };

/* ---------- Gráfico de barras: Orçamento x Realizado ---------- */
new Chart(document.getElementById("graficoBarras"), {
  type: "bar",
  data: {
    labels: ["Alimentação", "Transporte", "Despesas", "Dívidas", "Total"],
    datasets: [
      {
        label: "Orçamento",
        data: [220, 140, 155, 62, 180], // valores fictícios
        backgroundColor: COR.azul,
        borderRadius: { topLeft: 8, topRight: 8, bottomLeft: 4, bottomRight: 4 },
        borderSkipped: false,
      },
      {
        label: "Realizado",
        data: [120, 92, 200, 74, 155], // valores fictícios
        backgroundColor: COR.rosa,
        borderRadius: { topLeft: 8, topRight: 8, bottomLeft: 4, bottomRight: 4 },
        borderSkipped: false,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "rectRounded",
          boxWidth: 9,
          boxHeight: 9,
          padding: 16,
          color: "#161622",
        },
      },
      datalabels: { display: false },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#161622" },
      },
      y: {
        beginAtZero: true,
        max: 250,
        ticks: { stepSize: 50, color: "#161622" },
        grid: { color: "#e5e5ec" },
      },
    },
  },
});

/* ---------- Gráfico de pizza: Resumo de Gastos ---------- */
const gastos = [
  { nome: "Outros", valor: 15, cor: COR.azul },
  { nome: "Alimentação", valor: 28, cor: COR.amarelo },
  { nome: "Transporte", valor: 17, cor: COR.roxo },
  { nome: "Lazer", valor: 10, cor: COR.rosa },
  { nome: "Moradia", valor: 30, cor: COR.marinho },
];

new Chart(document.getElementById("graficoPizza"), {
  type: "pie",
  data: {
    labels: gastos.map((g) => g.nome),
    datasets: [
      {
        data: gastos.map((g) => g.valor),
        backgroundColor: gastos.map((g) => g.cor),
        borderWidth: 0,
      },
    ],
  },
  plugins: [ChartDataLabels],
  options: {
    responsive: true,
    maintainAspectRatio: false,
    animation: reduzirMovimento ? false : { animateRotate: true, animateScale: true, duration: 1600 },
    plugins: {
      legend: { display: false }, // a legenda é montada em HTML, logo abaixo
      datalabels: {
        color: (ctx) => (ctx.dataIndex === 1 ? "#161622" : "#fff"),
        font: { weight: "600", size: 12 },
        formatter: (valor) => valor + "%",
      },
      tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` } },
    },
  },
});

/* Legenda da pizza */
document.getElementById("legendaPizza").innerHTML = gastos
  .map((g) => `<li><i style="background:${g.cor}"></i>${g.nome}</li>`)
  .join("");