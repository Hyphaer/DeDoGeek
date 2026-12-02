
/* ========================================
   CONFIGURAÇÃO INICIAL
======================================== */

const selectedAnime = localStorage.getItem("selectedAnime");

const selectedDifficulty = localStorage.getItem("gameDifficulty");

const animeNames = {
    "naruto": "Naruto",
    "jojos": "JoJo's Bizarre Adventure",
    "one-piece": "One Piece",
    "demon-slayer": "Demon Slayer",
    "jujutsu-kaisen": "Jujutsu Kaisen",
    "attack-on-titan": "Attack on Titan"
};

// Verifica o anime selecionado
if (!selectedAnime || !animeNames[selectedAnime]) {
    window.location.href = "./index.html";
}

// Exibe o nome do anime
document.querySelector("#anime-title").textContent =
    animeNames[selectedAnime] || "Anime";


/* ========================================
   ELEMENTOS DA TELA
======================================== */

const questionText = document.querySelector("#question-text");
const answerOptions = document.querySelector("#answer-options");
const questionCounter = document.querySelector("#question-counter");
const questionProgress = document.querySelector("#question-progress");
const progressBar = document.querySelector("#progress-bar");
const scoreDisplay = document.querySelector("#quiz-score");
const nextButton = document.querySelector("#next-question");


/* ========================================
   CONFIGURAÇÃO DAS PERGUNTAS
======================================== */

const animeQuestions = typeof questionBank !== "undefined"
    ? (questionBank[selectedAnime] || [])
    : [];

// Filtra as perguntas pela dificuldade escolhida
let questions = animeQuestions.filter(question =>
    question.difficulty === selectedDifficulty
);

// Embaralha e seleciona 10 perguntas
questions = shuffleArray(questions).slice(0, 10);

let currentQuestion = 0;
let score = 0;
let answered = false;


/* ========================================
   EMBARALHAR ITENS
======================================== */

function shuffleArray(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[i]];

    }

    return shuffled;
}



/* ========================================
   MOSTRAR PERGUNTA
======================================== */

function showQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    questionText.textContent = question.question;

    questionCounter.textContent =
        `Pergunta ${currentQuestion + 1} de ${questions.length}`;

    const progress = Math.round(
        ((currentQuestion + 1) / questions.length) * 100
    );

    questionProgress.textContent = `${progress}%`;
    progressBar.style.width = `${progress}%`;
    progressBar.setAttribute("aria-valuenow", progress);

    answerOptions.innerHTML = "";

    // Prepara e embaralha as alternativas
    const shuffledOptions = shuffleArray(
        question.options.map((option, index) => ({
            text: option,
            correct: index === question.answer
        }))
    );

    // Descobre a nova posição da resposta correta
    const correctIndex = shuffledOptions.findIndex(
        option => option.correct
    );

    // Cria os botões das alternativas
    shuffledOptions.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "btn btn-outline-light answer-option";
        button.textContent = option.text;

        button.addEventListener("click", () => {
            selectAnswer(index, correctIndex, button);
        });

        answerOptions.appendChild(button);
    });

    nextButton.disabled = true;
    nextButton.textContent = "Próxima pergunta";
    nextButton.classList.remove("d-none");
}


/* ========================================
   SELECIONAR RESPOSTA
======================================== */

function selectAnswer(selected, correct, selectedButton) {

    if (answered) return;

    answered = true;

    const buttons = answerOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correct) {
            button.classList.remove("btn-outline-light");
            button.classList.add("btn-success");
        }

    });

    if (selected === correct) {

        score++;
        scoreDisplay.textContent = `Pontos: ${score}`;

    } else {

        selectedButton.classList.remove("btn-outline-light");
        selectedButton.classList.add("btn-danger");

    }

    nextButton.disabled = false;
}


/* ========================================
   PRÓXIMA PERGUNTA
======================================== */

nextButton.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        finishQuiz();

    }

});


/* ========================================
   FINALIZAR QUIZ
======================================== */

function finishQuiz() {

    // Salva os resultados da partida
    localStorage.setItem("finalScore", score);
    localStorage.setItem("totalQuestions", questions.length);

    // Vai para a página de resultados
    window.location.href = "./result.html";

}


/* ========================================
   INICIAR PARTIDA
======================================== */

if (typeof questionBank === "undefined" || questions.length === 0) {

    questionText.textContent =
        "Não encontramos perguntas para este anime.";

    answerOptions.innerHTML = "";

    nextButton.classList.add("d-none");

} else {

    showQuestion();

}
