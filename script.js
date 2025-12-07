// --- Global Variables ---
let correctAnswer = 0;
let currentOperator = '+'; 
let streak = 0;

// --- New Function: Event Listener for Enter Key ---
function setupEventListeners() {
    // Listener for the Enter key press on the answer input field
    const answerInput = document.getElementById('userAnswer');
    answerInput.addEventListener('keypress', function(e) {
        // Check if the key pressed is the 'Enter' key (key code 13)
        if (e.key === 'Enter') {
            e.preventDefault(); // Prevent the default form submission action
            checkAnswer();
        }
    });
    
    // Also, generate the first question automatically
    generateQuestion();
}

// --- Operator Selection (Unchanged) ---
function selectOperator(button, operator) {
    const buttons = document.querySelectorAll('.op-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentOperator = operator;
    generateQuestion(); 
}

// --- getRandomNumber (Unchanged) ---
function getRandomNumber(difficulty) {
    let max = 10;
    if (difficulty === 'medium') {
        max = 50;
    } else if (difficulty === 'hard') {
        max = 100;
    }
    return Math.floor(Math.random() * max) + 1;
}

// --- generateQuestion (Unchanged) ---
function generateQuestion() {
    const difficulty = document.getElementById('difficulty').value;
    const num1 = getRandomNumber(difficulty);
    const num2 = getRandomNumber(difficulty);
    
    let n1 = num1;
    let n2 = num2;
    let result = 0;

    if (currentOperator === '+') {
        result = n1 + n2;
    } else if (currentOperator === '-') {
        n1 = Math.max(num1, num2);
        n2 = Math.min(num1, num2);
        result = n1 - n2;
    } else if (currentOperator === '×') {
        result = n1 * n2;
    } else if (currentOperator === '÷') {
        let multiple = getRandomNumber(difficulty);
        n1 = multiple * num2;
        n2 = num2;
        if (n2 === 0) n2 = 1;
        result = multiple; 
    }

    correctAnswer = result;
    
    document.getElementById('question').innerHTML = `${n1} ${currentOperator} ${n2} = ?`;
    document.getElementById('userAnswer').value = '';
    document.getElementById('userAnswer').focus(); // Automatically focus the input for quick answering
    document.getElementById('feedback').className = 'feedback';
    document.getElementById('feedback').innerHTML = '';
}

// --- checkAnswer (Unchanged) ---
function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('userAnswer').value);
    const feedbackDiv = document.getElementById('feedback');

    if (isNaN(userAnswer)) {
        feedbackDiv.innerHTML = 'Please enter a number!';
        feedbackDiv.className = 'feedback';
        return;
    }

    if (userAnswer === correctAnswer) {
        // Correct Answer Logic
        feedbackDiv.innerHTML = '🎉 Correct! Keep the streak going!';
        feedbackDiv.className = 'feedback correct';
        streak++;
        document.getElementById('streakCount').textContent = streak;
        setTimeout(generateQuestion, 1200); // Shorter delay for faster practice

    } else {
        // Wrong Answer Logic
        feedbackDiv.innerHTML = `❌ Incorrect. The correct answer was **${correctAnswer}**. Try the next one!`;
        feedbackDiv.className = 'feedback incorrect';
        streak = 0; 
        document.getElementById('streakCount').textContent = streak;
    }
}

// --- Rough Work Canvas Functions (All canvas functions remain unchanged) ---

const canvas = document.getElementById('roughCanvas');
const ctx = canvas.getContext('2d');
let drawing = false;

function setupCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#fff';

    // Event Listeners for drawing
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mousemove', draw);
}

function startDrawing(e) {
    drawing = true;
    draw(e);
}

function stopDrawing() {
    drawing = false;
    ctx.beginPath();
}

function draw(e) {
    if (!drawing) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Ensure all setup runs when the page loads
window.onload = function() {
    setupCanvas();
    setupEventListeners(); // Run the new event listeners setup
};