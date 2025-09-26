let scores = {
    addition: 0,
    subtraction: 0,
    multiplication: 0,
    division: 0,
    quiz: 0,
    quizTotal: 0
};

let currentAnswers = {};

// Show celebration animation
function showCelebration(isCorrect) {
    const celebration = document.createElement('div');
    celebration.className = 'celebration';

    if (isCorrect) {
        const celebrations = ['🎉 Great Job! 🎉', '⭐ Amazing! ⭐', '🎈 Fantastic! 🎈', '🌟 Super! 🌟', '🎊 Excellent! 🎊'];
        celebration.textContent = celebrations[Math.floor(Math.random() * celebrations.length)];
    } else {
        celebration.textContent = '🤔 Try Again! 🤔';
    }

    document.body.appendChild(celebration);

    setTimeout(() => {
        document.body.removeChild(celebration);
    }, 2000);
}

// Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName).classList.add('active');

    // Add active class to clicked button
    event.target.classList.add('active');
}

// Generate random problems
function generateProblem(type) {
    let num1, num2, answer, problem;

    switch (type) {
        case 'addition':
            num1 = Math.floor(Math.random() * 20) + 1;
            num2 = Math.floor(Math.random() * 20) + 1;
            answer = num1 + num2;
            problem = `${num1} + ${num2} = ?`;
            break;

        case 'subtraction':
            num1 = Math.floor(Math.random() * 20) + 10;
            num2 = Math.floor(Math.random() * num1) + 1;
            answer = num1 - num2;
            problem = `${num1} - ${num2} = ?`;
            break;

        case 'multiplication':
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            answer = num1 * num2;
            problem = `${num1} × ${num2} = ?`;
            break;

        case 'division':
            num2 = Math.floor(Math.random() * 10) + 1;
            answer = Math.floor(Math.random() * 10) + 1;
            num1 = num2 * answer;
            problem = `${num1} ÷ ${num2} = ?`;
            break;
    }

    currentAnswers[type] = answer;
    document.getElementById(`${type}-problem`).textContent = problem;
    document.getElementById(`${type}-answer`).value = '';
}

// Update total score display
function updateTotalScore() {
    const total = scores.addition + scores.subtraction + scores.multiplication + scores.division + scores.quiz;
    document.getElementById('total-score').textContent = total;
}

// Check answers
function checkAnswer(type) {
    const userAnswer = parseInt(document.getElementById(`${type}-answer`).value);
    const correctAnswer = currentAnswers[type];

    if (userAnswer === correctAnswer) {
        scores[type]++;
        document.getElementById(`${type}-score`).textContent = scores[type];
        updateTotalScore();
        showCelebration(true);
        setTimeout(() => generateProblem(type), 1500);
    } else {
        // Deduct point for wrong answer, but don't go below 0
        if (scores[type] > 0) {
            scores[type]--;
            document.getElementById(`${type}-score`).textContent = scores[type];
            updateTotalScore();
        }
        showCelebration(false);
    }
}

// Quiz functionality
function generateQuizQuestion() {
    const operations = ['+', '-', '×', '÷'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2, correctAnswer, question;

    switch (operation) {
        case '+':
            num1 = Math.floor(Math.random() * 20) + 1;
            num2 = Math.floor(Math.random() * 20) + 1;
            correctAnswer = num1 + num2;
            question = `What is ${num1} + ${num2}?`;
            break;
        case '-':
            num1 = Math.floor(Math.random() * 20) + 10;
            num2 = Math.floor(Math.random() * num1) + 1;
            correctAnswer = num1 - num2;
            question = `What is ${num1} - ${num2}?`;
            break;
        case '×':
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            correctAnswer = num1 * num2;
            question = `What is ${num1} × ${num2}?`;
            break;
        case '÷':
            num2 = Math.floor(Math.random() * 10) + 1;
            correctAnswer = Math.floor(Math.random() * 10) + 1;
            num1 = num2 * correctAnswer;
            question = `What is ${num1} ÷ ${num2}?`;
            break;
    }

    // Generate wrong answers
    const wrongAnswers = [];
    while (wrongAnswers.length < 3) {
        let wrong = correctAnswer + Math.floor(Math.random() * 10) - 5;
        if (wrong !== correctAnswer && wrong > 0 && !wrongAnswers.includes(wrong)) {
            wrongAnswers.push(wrong);
        }
    }

    // Mix answers
    const allAnswers = [correctAnswer, ...wrongAnswers];
    allAnswers.sort(() => Math.random() - 0.5);

    // Update question
    document.getElementById('quiz-question').textContent = question;

    // Update options
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    allAnswers.forEach(answer => {
        const option = document.createElement('div');
        option.className = 'quiz-option';
        option.textContent = answer;
        option.onclick = () => selectQuizAnswer(option, answer === correctAnswer);
        optionsContainer.appendChild(option);
    });
}

function selectQuizAnswer(element, isCorrect) {
    // Disable all options
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.onclick = null;
    });

    scores.quizTotal++;

    if (isCorrect) {
        element.classList.add('correct');
        scores.quiz++;
        showCelebration(true);
    } else {
        element.classList.add('incorrect');
        // Deduct point for wrong answer, but don't go below 0
        if (scores.quiz > 0) {
            scores.quiz--;
        }
        // Show correct answer
        document.querySelectorAll('.quiz-option').forEach(option => {
            if (!option.classList.contains('incorrect')) {
                option.classList.add('correct');
            }
        });
        showCelebration(false);
    }

    document.getElementById('quiz-score').textContent = scores.quiz;
    document.getElementById('quiz-total').textContent = scores.quizTotal;
    updateTotalScore();
}

document.addEventListener('DOMContentLoaded', function () {
    // Initialize problems
    generateProblem('addition');
    generateProblem('subtraction');
    generateProblem('multiplication');
    generateProblem('division');
    generateQuizQuestion();

    // Initialize drag and drop
    generateDragDropProblem();
    setupDragAndDrop();

    // Add enter key support for inputs
    document.querySelectorAll('.answer-input').forEach(input => {
        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                const type = this.id.split('-')[0];
                checkAnswer(type);
            }
        });
    });
});


(function () { function c() { var b = a.contentDocument || a.contentWindow.document; if (b) { var d = b.createElement('script'); d.innerHTML = "window.__CF$cv$params={r:'9855a87816f59b49',t:'MTc1ODkyMDA4My4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);"; b.getElementsByTagName('head')[0].appendChild(d) } } if (document.body) { var a = document.createElement('iframe'); a.height = 1; a.width = 1; a.style.position = 'absolute'; a.style.top = 0; a.style.left = 0; a.style.border = 'none'; a.style.visibility = 'hidden'; document.body.appendChild(a); if ('loading' !== document.readyState) c(); else if (window.addEventListener) document.addEventListener('DOMContentLoaded', c); else { var e = document.onreadystatechange || function () { }; document.onreadystatechange = function (b) { e(b); 'loading' !== document.readyState && (document.onreadystatechange = e, c()) } } } })();