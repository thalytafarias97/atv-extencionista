// script.js

// Perguntas para página 1 (História Local)
const perguntasHistoria = [
  {
    pergunta: "Por que é importante conhecer a história local?",
    opcoes: [
      "Para valorizar nossas raízes e entender as transformações da comunidade.",
      "Apenas para decorar datas importantes.",
      "Para substituir as histórias do mundo."
    ],
    correta: 0
  },
  {
    pergunta: "Uma atividade para aprender sobre a história local é:",
    opcoes: [
      "Entrevistar pessoas mais velhas da comunidade.",
      "Assistir apenas filmes de ficção.",
      "Ignorar os registros antigos."
    ],
    correta: 0
  },
  {
    pergunta: "O que podemos comparar para entender mudanças no tempo?",
    opcoes: [
      "Casas, escolas e transportes antigos e atuais.",
      "Somente o clima.",
      "Somente desenhos animados."
    ],
    correta: 0
  }
];

// Perguntas para página 2 (Meio Ambiente)
const perguntasMeioAmbiente = [
  {
    pergunta: "Cuidar do meio ambiente ajuda a:",
    opcoes: [
      "Proteger a natureza e garantir qualidade de vida.",
      "Aumentar o lixo nas ruas.",
      "Acabar com as florestas."
    ],
    correta: 0
  },
  {
    pergunta: "Uma ação simples para preservar o meio ambiente é:",
    opcoes: [
      "Separar o lixo para reciclagem.",
      "Desperdiçar água.",
      "Queimar lixo a céu aberto."
    ],
    correta: 0
  },
  {
    pergunta: "O que é reutilizar?",
    opcoes: [
      "Usar algo mais de uma vez ou dar nova função.",
      "Jogar fora o que não serve.",
      "Comprar sempre novo."
    ],
    correta: 0
  }
];

// Função para montar o quiz na tela
function montarQuiz(perguntas) {
  const questionsDiv = document.getElementById('questions');
  if (!questionsDiv) return; // se não existir quiz na página

  questionsDiv.innerHTML = '';
  perguntas.forEach((q, i) => {
    const questionHTML = `
      <div class="question">
        <p><strong>${q.pergunta}</strong></p>
        ${q.opcoes.map((opcao, idx) =>
          `<label>
             <input type="radio" name="q${i}" value="${idx}" />
             ${opcao}
           </label><br>`).join('')}
      </div>
    `;
    questionsDiv.innerHTML += questionHTML;
  });

  // limpa o resultado anterior ao montar
  const resultDiv = document.getElementById('quizResult');
  if (resultDiv) resultDiv.textContent = '';
}

// Função para corrigir o quiz
function corrigirQuiz(perguntas) {
  let acertos = 0;
  perguntas.forEach((q, i) => {
    const resposta = document.querySelector(`input[name="q${i}"]:checked`);
    if (resposta && parseInt(resposta.value) === q.correta) {
      acertos++;
    }
  });
  const resultDiv = document.getElementById('quizResult');
  if (resultDiv) {
    resultDiv.textContent = `Você acertou ${acertos} de ${perguntas.length} perguntas.`;
    resultDiv.focus();
  }
}

// Detecta página e carrega perguntas
document.addEventListener('DOMContentLoaded', () => {
  let perguntasAtuais = [];

  // verifica qual página está aberta pelo nome do arquivo na URL
  if (window.location.pathname.includes('pagina1.html')) {
    perguntasAtuais = perguntasHistoria;
  } else if (window.location.pathname.includes('pagina2.html')) {
    perguntasAtuais = perguntasMeioAmbiente;
  }

  // se houver quiz na página, monta
  montarQuiz(perguntasAtuais);

  const submitBtn = document.getElementById('submitQuiz');
  const resetBtn = document.getElementById('resetQuiz');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => corrigirQuiz(perguntasAtuais));
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => montarQuiz(perguntasAtuais));
  }
});