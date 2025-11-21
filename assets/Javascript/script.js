const quizData = [
    {
        question: "1. Qual das opções representa corretamente o papel do sistema operacional dentro de um computador?",
        options: [
            "É um tipo de hardware responsável por armazenar dados.",
            "Atua como intermediário entre o hardware e os programas do usuário.",
            "É um aplicativo de edição de imagem.",
            "É responsável apenas por criar planilhas e textos.",
            "Substitui o processador nas tarefas do sistema."
        ],
        answer: 1,
        explanation: "O Sistema Operacional (como Windows, Linux, Android) gerencia os recursos do hardware e fornece serviços para que os programas do usuário possam rodar."
    },
    {
        question: "2. Um dos princípios fundamentais da computação é o uso de algoritmos. Assinale a correta:",
        options: [
            "Um algoritmo é um componente físico do computador.",
            "Um algoritmo é apenas uma sequência de números binários.",
            "Um algoritmo é uma sequência de passos lógicos e finitos que resolvem um problema ou executam uma tarefa.",
            "Um algoritmo é um programa de computador escrito em qualquer linguagem.",
            "Nenhuma das Alternativas."
        ],
        answer: 2,
        explanation: "Algoritmo é a lógica, o 'passo a passo' (como uma receita de bolo) para resolver um problema, antes mesmo de virar código."
    },
    {
        question: "3. Em um programa que altera o brilho de uma imagem digital, qual estrutura é mais comumente utilizada para percorrer todos os pixels?",
        options: [
            "Estrutura de decisão switch-case.",
            "Estrutura de repetição aninhada (loops duplos).",
            "Vetor unidimensional sem índices.",
            "Estrutura condicional if.",
            "Função de recursão infinita."
        ],
        answer: 1,
        explanation: "Imagens são matrizes (linhas e colunas). Para percorrer cada pixel, usamos um loop dentro do outro: um para as linhas e outro para as colunas."
    },
    {
        question: "4. O pensamento computacional envolve quatro pilares. Qual alternativa apresenta um deles corretamente?",
        options: [
            "Utilizar apenas lógica matemática para resolver qualquer problema.",
            "Ignorar padrões repetitivos no problema.",
            "Resolver manualmente todas as etapas sem automatização.",
            "Decompor um problema complexo em partes menores e mais simples de resolver.",
            "Memorizar comandos de programação sem compreender o problema."
        ],
        answer: 3,
        explanation: "A Decomposição é um dos pilares essenciais. Ela facilita a resolução de problemas grandes quebrando-os em partes menores gerenciáveis."
    },
    {
        question: "5. Qual dos componentes abaixo é responsável por executar as instruções e realizar operações lógicas e aritméticas?",
        options: [
            "CPU (Unidade Central de Processamento)",
            "Disco rígido (HD)",
            "Fonte de alimentação",
            "Memória RAM",
            "Placa-mãe"
        ],
        answer: 0,
        explanation: "A CPU é o 'cérebro' do computador, responsável por processar todas as instruções e cálculos."
    },
    {
        question: "6. Podemos classificar as linguagens de programação em:",
        options: [
            "Linguagem Natural e Linguagem Artificial.",
            "Linguagem de Programação e Linguagem de Design.",
            "Linguagem de Comando e Linguagem de Análise.",
            "Linguagem de Alto Nível e Linguagem de Baixo Nível.",
            "Linguagem de Proteção e Linguagem de Acesso."
        ],
        answer: 3,
        explanation: "Alto Nível são próximas da linguagem humana (Python, Java). Baixo Nível são próximas da máquina (Assembly, Binário)."
    },
    {
        question: "7. Segundo a Lei de Moore, o que dobra a cada intervalo de aproximadamente 18 a 24 meses?",
        options: [
            "O preço dos novos chips.",
            "A quantidade de valor produzida.",
            "O número de transistores embutidos em novos chips disponíveis no mercado.",
            "O número de chips vendidos.",
            "A velocidade em GigaHertz das CPUs."
        ],
        answer: 2,
        explanation: "A Lei de Moore prevê o aumento exponencial da capacidade de processamento através da duplicação de transistores nos chips."
    },
    {
        question: "8. Considere a grade de pixels a seguir. Quais são as coordenadas dos pixels em preto?",
        img: "assets/img/q8_code.jpg",
        options: [
            "(1,2) e (5,5)",
            "(0,0) e (6,5)",
            "(1,1) e (5,4)",
            "(0,0) e (5,4)",
            "(1,1) e (6,5)"
        ],
        answer: 3,
        explanation: "Em matrizes de computação, geralmente começamos a contagem do índice 0. O primeiro pixel superior esquerdo é (0,0)."
    },
    {
        question: "9. Qual é a principal barreira apontada para a aplicação do pensamento computacional nas escolas?",
        options: [
            "O pequeno número de professores capacitados no tema.",
            "A falta de interesse dos alunos.",
            "A falta de tecnologia na residência.",
            "O alto custo dos investimentos.",
            "A grande influência política."
        ],
        answer: 0,
        explanation: "A falta de formação específica para docentes é o maior gargalo atual para o ensino de tecnologia."
    },
    {
        question: "10. Analise o código: num1=10; num2=5; result=num1/num2; print(result). Qual o resultado?",
        img: "assets/img/q10_code.jpg",
        options: [
            "-5",
            "5",
            "result",
            "2",
            "15"
        ],
        answer: 3,
        explanation: "O código divide 10 por 5. A operação '/' representa divisão. O resultado é 2."
    },
    {
        question: "11. Assinale a alternativa que melhor representa a capacidade dos computadores.",
        options: [
            "Computadores são capazes de discernir e compreender, por exemplo, usando inteligência artificial. Os computadores são capazes de executar bilhões de instruções por segundo.",
            "Os computadores são capazes de executar bilhões de instruções por segundo. Computadores são capazes de discernir e compreender, por exemplo, usando inteligência artificial.",
            "Um computador possui a capacidade de discernimento/compreensão, pois eles simulam pessoas que são dotadas de tais habilidades essencialmente humanas, que escrevem listas de instruções para os computadores.",
            "Os computadores são capazes de executar bilhões de instruções por segundo. Toda e qualquer capacidade de discernimento/compreensão é ausente em computadores. São as pessoas, dotadas de tais habilidades essencialmente humanas, que escrevem listas de instruções para os computadores, que, embora não façam ideia do objetivo da execução das instruções em questão, geram resultados que fazem sentido para as pessoas.",
            "Computadores são capazes de discernir e compreender, por exemplo, usando inteligência artificial. Toda e qualquer capacidade de discernimento/compreensão não é ausente em computadores."
        ],
        answer: 3,
        explanation: "Computadores são máquinas de processamento rápido (bilhões de instruções), mas não possuem consciência ou compreensão semântica real. O sentido lógico vem do ser humano que programou."
    },
    {
        question: "12. Qual é a principal função de uma CPU?",
        options: [
            "Armazenar programas.",
            "Realizar cálculos matemáticos complexos e lógica.",
            "Fornecer energia.",
            "Controlar entrada/saída.",
            "Armazenar dados a longo prazo."
        ],
        answer: 1,
        explanation: "A função primária é o processamento lógico e aritmético dos dados."
    },
    {
        question: "13. Sobre pensamento computacional, podemos afirmar que:",
        options: [
            "Baseia-se em humanos decompondo problemas de forma estruturada para computadores.",
            "O software já vem provido de inteligência.",
            "Nenhuma resposta se aplica.",
            "Dispensa a capacidade humana.",
            "Não precisa ser estruturado."
        ],
        answer: 0,
        explanation: "É uma habilidade humana de estruturar problemas de forma que um computador (ou outro humano) possa resolver."
    },
    {
        question: "14. Qual a melhor definição para pensamento computacional?",
        options: [
            "Tarefas automatizadas por IAs.",
            "Sequência de passos de código.",
            "Processamento ultra rápido sem humanos.",
            "Usar o computador como instrumento de aumento do poder cognitivo e operacional humano.",
            "Processamentos baseados em IA."
        ],
        answer: 3,
        explanation: "O pensamento computacional visa ampliar a capacidade humana de resolver problemas usando ferramentas tecnológicas."
    },
    {
        question: "15. O que é a decomposição no pensamento computacional?",
        options: [
            "Dividir um problema complexo em partes menores e mais fáceis de gerenciar.",
            "Identificar tendências e padrões.",
            "Nenhuma das opções.",
            "Abstrair detalhes irrelevantes.",
            "Criar algoritmos."
        ],
        answer: 0,
        explanation: "Decomposição é a estratégia de 'dividir para conquistar', tornando problemas complexos mais simples."
    },
    {
        question: "16. Marque a alternativa ERRADA sobre habilidades do futuro:",
        options: [
            "Nenhuma das respostas se aplica (Implica que todas as outras são corretas).",
            "Orientação para servir.",
            "Pensamento crítico.",
            "Capacidade de julgamento e decisão.",
            "Criatividade."
        ],
        answer: 0,
        explanation: "Todas as opções listadas (Criatividade, Pensamento Crítico, etc.) SÃO habilidades do futuro, logo a opção 'Nenhuma se aplica' é a exceção no contexto da pergunta."
    },
    {
        question: "17. O que diz a Lei de Moore corretamente?",
        options: [
            "Gordon Moore (Microsoft), dobra a cada 2 anos.",
            "Gordon Moore (Intel), transistores dobram aprox. a cada 2 anos (18-24 meses).",
            "Gordon Moore (HP), dobra a cada 2 anos.",
            "Gordon Moore (Intel), dobra a cada 5 anos.",
            "Gordon Moore (HP), dobra a cada 5 anos."
        ],
        answer: 1,
        explanation: "Gordon Moore foi cofundador da Intel e sua lei trata da densidade de transistores em circuitos integrados."
    },
    {
        question: "18. O que é um algoritmo?",
        options: [
            "Sistema de nuvem.",
            "Hardware gráfico.",
            "Técnica de compressão.",
            "Conjunto de instruções passo a passo para resolver um problema.",
            "Linguagem de programação."
        ],
        answer: 3,
        explanation: "Algoritmo é a sequência finita de passos bem definidos para executar uma tarefa."
    },
    {
        question: "19. Qual foi o impacto do ENIAC?",
        options: [
            "Base dos PCs gráficos.",
            "Demonstrou a possibilidade de executar cálculos de alta complexidade de maneira eletrônica.",
            "Reduziu consumo de energia.",
            "Base para smartphones.",
            "Avanço de redes neurais profundas."
        ],
        answer: 1,
        explanation: "O ENIAC foi um dos primeiros computadores eletrônicos de propósito geral, provando que cálculos complexos podiam ser automatizados eletronicamente."
    },
    {
        question: "20. Diferença entre Algoritmo e Código:",
        options: [
            "Algoritmo é software pronto, código é abstrato.",
            "Algoritmo é específico de linguagem.",
            "Algoritmo é parte física.",
            "Um algoritmo é uma descrição de alto nível (passos); Código é a implementação concreta.",
            "Algoritmo é código escrito."
        ],
        answer: 3,
        explanation: "O algoritmo é o plano/lógica (abstrato). O código é a tradução desse plano para uma linguagem que a máquina entende (concreto)."
    }
];

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; 

const questionText = document.getElementById("question-text");
const questionImg = document.getElementById("question-img");
const optionsBox = document.getElementById("options-box");
const nextBtn = document.getElementById("next-btn");
const progressFill = document.getElementById("progress");
const questionBox = document.getElementById("question-box");
const resultBox = document.getElementById("result-box");
const scoreSpan = document.getElementById("score");
const totalSpan = document.getElementById("total");
const reviewContainer = document.getElementById("review-container");
const toggleReviewBtn = document.getElementById("toggle-review-btn");



function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

function loadQuestion() {
    nextBtn.style.display = "none";
    optionsBox.innerHTML = "";
    
    const currentData = quizData[currentQuestionIndex];
    questionText.innerText = currentData.question;

    if (currentData.img) {
        questionImg.src = currentData.img;
        questionImg.style.display = "block";
    } else {
        questionImg.style.display = "none";
        questionImg.src = "";
    }

    const progressPercent = ((currentQuestionIndex) / quizData.length) * 100;
    progressFill.style.width = `${progressPercent}%`;

    currentData.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.onclick = () => checkAnswer(index, button);
        optionsBox.appendChild(button);
    });
}

function checkAnswer(selectedIndex, button) {
    const currentData = quizData[currentQuestionIndex];
    const allOptions = optionsBox.querySelectorAll(".option-btn");

    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selected: selectedIndex,
        correct: currentData.answer
    });

    allOptions.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentData.answer) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        allOptions[currentData.answer].classList.add("correct");
    }

    nextBtn.style.display = "block";
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    questionBox.style.display = "none";
    resultBox.style.display = "block";
    scoreSpan.innerText = score;
    totalSpan.innerText = quizData.length;
    progressFill.style.width = "100%";
    
    generateReview();
}

function generateReview() {
    reviewContainer.innerHTML = ""; 
    
    quizData.forEach((data, index) => {
        const userAnswer = userAnswers[index];
        
        if (!userAnswer) return;

        const isCorrect = userAnswer.selected === data.answer;
        
        const userSelectedText = data.options[userAnswer.selected];
        const correctText = data.options[data.answer];
        
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("review-item");
        
        const statusText = isCorrect ? "✅ Você Acertou!" : "❌ Você Errou";
        const statusClass = isCorrect ? "status-correct" : "status-wrong";

        let feedbackHtml = `
            <p style="margin: 8px 0;">
                <strong>Sua resposta:</strong> <span style="color: ${isCorrect ? 'green' : 'red'}">${userSelectedText}</span>
            </p>
        `;

        if (!isCorrect) {
            feedbackHtml += `
                <p style="margin: 8px 0; color: green;">
                    <strong>Resposta correta:</strong> ${correctText}
                </p>
            `;
        }

        itemDiv.innerHTML = `
            <span class="review-question">${data.question}</span>
            <span class="review-status ${statusClass}">${statusText}</span>
            ${feedbackHtml}
            <p class="review-explanation"><strong>Explicação:</strong> ${data.explanation}</p>
        `;
        
        reviewContainer.appendChild(itemDiv);
    });
}

function toggleReview() {
    if (reviewContainer.style.display === "none" || reviewContainer.style.display === "") {
        reviewContainer.style.display = "block";
        toggleReviewBtn.innerText = "Ocultar Gabarito";
    } else {
        reviewContainer.style.display = "none";
        toggleReviewBtn.innerText = "Ver Gabarito Comentado";
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = []; 
    
    reviewContainer.style.display = "none";
    resultBox.style.display = "none";
    questionBox.style.display = "block";
    
    loadQuestion();
}

document.addEventListener('DOMContentLoaded', () => {
    loadQuestion();
    totalSpan.innerText = quizData.length;
});
