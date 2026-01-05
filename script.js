const questions = [
    { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
    { question: "Which represents the longest river in the world?", options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"], correct: 1 },
    { question: "What is the largest continent on Earth?", options: ["Africa", "North America", "Asia", "Europe"], correct: 2 },
    { question: "Which country has the most natural lakes?", options: ["Canada", "USA", "Russia", "India"], correct: 0 },
    { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 },
    { question: "Which desert is the largest in the world?", options: ["Sahara Desert", "Arabian Desert", "Gobi Desert", "Antarctic Desert"], correct: 3 },
    { question: "Mount Everest is located in which mountain range?", options: ["Andes", "Rockies", "Alps", "Himalayas"], correct: 3 },
    { question: "Which city is known as the 'City of Love'?", options: ["Venice", "Paris", "Rome", "Florence"], correct: 1 },
    { question: "What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correct: 2 },
    { question: "Which ocean is the largest?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], correct: 3 },
    { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], correct: 2 },
    { question: "Which country has the largest population?", options: ["India", "China", "USA", "Indonesia"], correct: 0 },
    { question: "What is the longest river in Europe?", options: ["Danube", "Rhine", "Volga", "Seine"], correct: 2 },
    { question: "Which African country is known as the 'Rainbow Nation'?", options: ["Kenya", "Nigeria", "South Africa", "Egypt"], correct: 2 },
    { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Montreal", "Ottawa"], correct: 3 },
    { question: "Which country is famous for tulips and windmills?", options: ["Belgium", "Netherlands", "Germany", "Denmark"], correct: 1 },
    { question: "What is the largest island in the world?", options: ["Greenland", "New Guinea", "Borneo", "Madagascar"], correct: 0 },
    { question: "Which river flows through Cairo?", options: ["Nile", "Amazon", "Yangtze", "Ganges"], correct: 0 },
    { question: "What is the capital of Brazil?", options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], correct: 2 },
    { question: "Which U.S. state is the Grand Canyon located in?", options: ["Nevada", "Utah", "Arizona", "New Mexico"], correct: 2 },
    { question: "What is the highest waterfall in the world?", options: ["Niagara Falls", "Victoria Falls", "Angel Falls", "Iguazu Falls"], correct: 2 },
    { question: "Which country is known as the Land of the Rising Sun?", options: ["China", "Korea", "Japan", "Thailand"], correct: 2 },
    { question: "What is the capital of Italy?", options: ["Milan", "Venice", "Rome", "Naples"], correct: 2 },
    { question: "Which continent is the Sahara Desert located in?", options: ["Asia", "South America", "Africa", "Australia"], correct: 2 },
    { question: "What is the main language spoken in Brazil?", options: ["Spanish", "Portuguese", "English", "French"], correct: 1 },
    { question: "Which country has the most islands?", options: ["Sweden", "Philippines", "Indonesia", "Japan"], correct: 0 },
    { question: "What is the capital of Russia?", options: ["St. Petersburg", "Moscow", "Kiev", "Minsk"], correct: 1 },
    { question: "Which mountain is known as the 'Roof of the World'?", options: ["K2", "Mount Everest", "Pamir Mountains", "Kilimanjaro"], correct: 2 },
    { question: "What is the deepest point in the ocean?", options: ["Mariana Trench", "Tonga Trench", "Puerto Rico Trench", "Java Trench"], correct: 0 },
    { question: "Which country is home to the Great Barrier Reef?", options: ["Brazil", "Australia", "Indonesia", "Mexico"], correct: 1 },
    { question: "What is the capital of Argentina?", options: ["Santiago", "Bogotá", "Buenos Aires", "Lima"], correct: 2 },
    { question: "Which European country is boot-shaped?", options: ["Greece", "Spain", "Italy", "Portugal"], correct: 2 },
    { question: "What is the currency of the United Kingdom?", options: ["Euro", "Dollar", "Pound Sterling", "Franc"], correct: 2 },
    { question: "Which city is located on two continents?", options: ["Istanbul", "Moscow", "Cairo", "Dubai"], correct: 0 },
    { question: "What is the capital of Egypt?", options: ["Alexandria", "Luxor", "Giza", "Cairo"], correct: 3 },
    { question: "Which country is formerly known as Burma?", options: ["Thailand", "Vietnam", "Myanmar", "Laos"], correct: 2 },
    { question: "What is the largest lake in Africa?", options: ["Lake Tanganyika", "Lake Victoria", "Lake Malawi", "Lake Chad"], correct: 1 },
    { question: "Which country gave the Statue of Liberty to the USA?", options: ["England", "Germany", "France", "Spain"], correct: 2 },
    { question: "What is the capital of South Korea?", options: ["Seoul", "Busan", "Incheon", "Daegu"], correct: 0 },
    { question: "Which country is known as the Land of Fire and Ice?", options: ["Norway", "Iceland", "Greenland", "Finland"], correct: 1 },
    { question: "What is the capital of Spain?", options: ["Barcelona", "Seville", "Valencia", "Madrid"], correct: 3 },
    { question: "Which river runs through London?", options: ["Thames", "Seine", "Danube", "Rhine"], correct: 0 },
    { question: "What is the smallest continent?", options: ["Europe", "Antarctica", "Australia", "South America"], correct: 2 },
    { question: "Which country is famous for the Taj Mahal?", options: ["Pakistan", "Bangladesh", "Nepal", "India"], correct: 3 },
    { question: "What is the capital of Germany?", options: ["Munich", "Frankfurt", "Berlin", "Hamburg"], correct: 2 },
    { question: "Which South American country speaks Dutch?", options: ["Suriname", "Guyana", "Brazil", "Venezuela"], correct: 0 },
    { question: "What is the largest state in the USA by area?", options: ["Texas", "California", "Alaska", "Montana"], correct: 2 },
    { question: "Which country is the home of the kangaroo?", options: ["New Zealand", "South Africa", "Australia", "Austria"], correct: 2 },
    { question: "What is the capital of Thailand?", options: ["Hanoi", "Phnom Penh", "Bangkok", "Jakarta"], correct: 2 },
    { question: "Which imaginary line divides the earth into Northern and Southern Hemispheres?", options: ["Prime Meridian", "Equator", "Tropic of Cancer", "Tropic of Capricorn"], correct: 1 }
];

let currentQuestionIndex = 0;
let score = 0;
let isAnswering = false;
let shuffledQuestions = [];

// DOM Elements
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score');
const progressBar = document.getElementById('progress-bar');
const currentQuestionNum = document.getElementById('current-question-num');
const totalQuestionsNum = document.getElementById('total-questions');

const gameOverModal = document.getElementById('game-over-modal');
const victoryModal = document.getElementById('victory-modal');
const finalScoreDisplay = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');
const playAgainBtn = document.getElementById('play-again-btn');

// Fisher-Yates Shuffle Algorithm
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Initialize Game
function initGame() {
    currentQuestionIndex = 0;
    score = 0;
    isAnswering = false;

    // Shuffle questions heavily
    shuffledQuestions = shuffleArray([...questions]);

    updateScore();
    totalQuestionsNum.textContent = shuffledQuestions.length;

    // Hide modals
    gameOverModal.classList.add('hidden');
    victoryModal.classList.add('hidden');

    loadQuestion();
}

// Load Question
function loadQuestion() {
    const question = shuffledQuestions[currentQuestionIndex];
    questionText.textContent = question.question;
    currentQuestionNum.textContent = currentQuestionIndex + 1;

    // Update progress bar
    const progress = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;

    // Clear previous options
    optionsContainer.innerHTML = '';

    // Create option buttons
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = option;
        btn.addEventListener('click', () => checkAnswer(index, btn, question.correct));
        optionsContainer.appendChild(btn);
    });

    isAnswering = false;
}

// Check Answer
function checkAnswer(selectedIndex, btn, correctIndex) {
    if (isAnswering) return;
    isAnswering = true;

    if (selectedIndex === correctIndex) {
        // Correct Answer
        btn.classList.add('correct');
        score += 10;
        updateScore();

        // Wait briefly then go to next question
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < shuffledQuestions.length) {
                loadQuestion();
            } else {
                showVictory();
            }
        }, 1000);
    } else {
        // Wrong Answer
        btn.classList.add('wrong');

        // Highlight the correct answer
        const options = optionsContainer.children;
        // Note: The options might not be in the original order if we shuffled options too, 
        // but here we didn't shuffle options within the question object, only the questions array.
        // So the index matches the DOM order.
        if (options[correctIndex]) {
            options[correctIndex].classList.add('correct');
        }

        setTimeout(() => {
            showGameOver();
        }, 1000);
    }
}

function updateScore() {
    scoreDisplay.textContent = score;
}

function showGameOver() {
    finalScoreDisplay.textContent = score;
    gameOverModal.classList.remove('hidden');
}

function showVictory() {
    victoryModal.classList.remove('hidden');
    // Update progress bar to 100%
    progressBar.style.width = '100%';
}

// Event Listeners
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Start the game
initGame();
