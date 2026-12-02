
/* ========================================
   CONFIGURAÇÃO DOS RESULTADOS
======================================== */

const selectedAnime = localStorage.getItem("selectedAnime");
const finalScore = Number(localStorage.getItem("finalScore"));
const totalQuestions = Number(localStorage.getItem("totalQuestions"));

// Verifica se existe um resultado válido
if (!selectedAnime || totalQuestions <= 0) {
    window.location.href = "./index.html";
}

const animeNames = {
    "naruto": "Naruto",
    "jojos": "JoJo's Bizarre Adventure",
    "one-piece": "One Piece",
    "demon-slayer": "Demon Slayer",
    "jujutsu-kaisen": "Jujutsu Kaisen",
    "attack-on-titan": "Attack on Titan"
};


/* ========================================
   ELEMENTOS DA TELA
======================================== */

const animeTitle = document.querySelector("#result-anime");
const scoreDisplay = document.querySelector("#result-score");
const resultMessage = document.querySelector("#result-message");
const playAgainButton = document.querySelector("#play-again");


/* ========================================
   EXIBIR RESULTADO
======================================== */

animeTitle.textContent = animeNames[selectedAnime] || "Anime";

scoreDisplay.textContent =
    `${finalScore} / ${totalQuestions}`;

const percentage = totalQuestions > 0
    ? (finalScore / totalQuestions) * 100
    : 0;

if (percentage === 100) {
    resultMessage.textContent = "Perfeito! Você acertou todas as perguntas!";
} else if (percentage >= 70) {
    resultMessage.textContent = "Muito bem! Você conhece bastante esse anime!";
} else if (percentage >= 40) {
    resultMessage.textContent = "Bom trabalho! Continue praticando!";
} else {
    resultMessage.textContent = "Não desanime! Que tal tentar novamente?";
}


/* ========================================
   JOGAR NOVAMENTE
======================================== */

playAgainButton.addEventListener("click", function () {
    window.location.href = "./quiz.html";
});
