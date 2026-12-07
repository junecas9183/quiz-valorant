const perguntas = [
  { texto: "Qual empresa desenvolveu o Valorant?",
    opcoes: ["Valve", "Riot Games", "Blizzard", "Epic Games"], correta: 1 },
  { texto: "Em que ano o Valorant foi lançado oficialmente?",
    opcoes: ["2018", "2019", "2020", "2022"], correta: 2 },
  { texto: "Quantos rounds um time precisa vencer para ganhar uma partida padrão?",
    opcoes: ["13", "15", "16", "10"], correta: 0 },
  { texto: "Como se chama o artefato que os atacantes plantam no bomb?",
    opcoes: ["C4", "Orbe", "Núcleo", "Spike"], correta: 3 },
  { texto: "Qual é a função do agente Jett?",
    opcoes: ["Sentinela", "Controlador", "Duelista", "Iniciador"], correta: 2 },
  { texto: "Qual agente tem a habilidade ultimate de reviver um aliado?",
    opcoes: ["Brimstone", "Phoenix", "Sage", "Raze"], correta: 2 },
  { texto: "Qual é a arma mais cara da loja?",
    opcoes: ["Vandal", "Phantom", "Odin", "Operator"], correta: 3 },
  { texto: "Qual pistola todo jogador recebe no início de cada rodada?",
    opcoes: ["Ghost", "Classic", "Sheriff", "Frenzy"], correta: 1 },
  { texto: "Qual mapa é conhecido por ter Portais?",
    opcoes: ["Ascent", "Split", "Bind", "Icebox"], correta: 2 },
  { texto: "Qual mapa possui três bombsites (A, B e C)?",
    opcoes: ["Haven", "Bind", "Split", "Ascent"], correta: 0 }
];

let atual = 0;
let pontos = 0;

const telaInicio = document.getElementById("tela-inicio");
const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");
const contador = document.getElementById("contador");
const placar = document.getElementById("pontos");
const pergunta = document.getElementById("pergunta");
const alternativas = document.getElementById("alternativas");
const btnProxima = document.getElementById("btn-proxima");
const textoResultado = document.getElementById("texto-resultado");

function mostrarPergunta() {
  const p = perguntas[atual];

  pergunta.textContent = p.texto;
  contador.textContent = "Pergunta " + (atual + 1) + " de " + perguntas.length;
  placar.textContent = "Pontos: " + pontos;
  alternativas.innerHTML = "";
  btnProxima.classList.add("escondido");

  p.opcoes.forEach(function (opcao, i) {
    const botao = document.createElement("button");
    botao.textContent = opcao;
    botao.addEventListener("click", function () {
      responder(i);
    });
    alternativas.appendChild(botao);
  });
}

function responder(escolhida) {
  const correta = perguntas[atual].correta;
  const botoes = alternativas.querySelectorAll("button");

  if (escolhida === correta) {
    pontos++;
    placar.textContent = "Pontos: " + pontos;
  } else {
    botoes[escolhida].classList.add("errada");
  }

  botoes[correta].classList.add("certa");
  botoes.forEach(function (b) {
    b.disabled = true;
  });

  if (atual === perguntas.length - 1) {
    btnProxima.textContent = "Ver resultado";
  } else {
    btnProxima.textContent = "Próxima";
  }
  btnProxima.classList.remove("escondido");
}

function proxima() {
  atual++;
  if (atual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  telaQuiz.classList.add("escondido");
  telaResultado.classList.remove("escondido");
  textoResultado.textContent =
    "Você acertou " + pontos + " de " + perguntas.length + " perguntas.";
}

function iniciar() {
  atual = 0;
  pontos = 0;
  telaInicio.classList.add("escondido");
  telaResultado.classList.add("escondido");
  telaQuiz.classList.remove("escondido");
  mostrarPergunta();
}

document.getElementById("btn-iniciar").addEventListener("click", iniciar);
document.getElementById("btn-reiniciar").addEventListener("click", iniciar);
btnProxima.addEventListener("click", proxima);