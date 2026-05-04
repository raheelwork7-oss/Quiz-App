const quizData = {
    graphic: {
        title: "Graphic Designing",
        questions: [
            {
                q: "What does RGB stand for in color theory?",
                options: ["Red, Green, Blue", "Red, Grey, Black", "Row, Grid, Block", "Raster, Graphic, Bitmap"],
                answer: 0
            },
            {
                q: "Which of these Adobe software is primarily used for creating vector graphics?",
                options: ["Adobe Photoshop", "Adobe Premiere", "Adobe Illustrator", "Adobe After Effects"],
                answer: 2
            },
            {
                q: "What is the 'Rule of Thirds' primarily used for?",
                options: ["Choosing colors", "Composition and alignment", "Typography styling", "Saving files"],
                answer: 1
            },
            {
                q: "Which file format is best suited for images that require a transparent background?",
                options: ["JPEG", "PDF", "MP4", "PNG"],
                answer: 3
            },
            {
                q: "What does 'Typography' refer to in design?",
                options: ["The arrangement of text and typefaces", "The process of drawing vector shapes", "The layout of printed pages", "The science of color combinations"],
                answer: 0
            }
        ]
    },
    web: {
        title: "Web Development",
        questions: [
            {
                q: "What does HTML stand for?",
                options: ["HyperText Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Tool Multi Language"],
                answer: 0
            },
            {
                q: "Which technology is primarily used for styling web pages?",
                options: ["JavaScript", "HTML", "CSS", "Python"],
                answer: 2
            },
            {
                q: "Which of the following is a popular JavaScript library wrapper for building user interfaces?",
                options: ["Django", "React", "Laravel", "Spring Boot"],
                answer: 1
            },
            {
                q: "What does API stand for?",
                options: ["Automated Programming Interface", "Application Programming Interface", "Advanced Peripheral Integration", "Application Process Integration"],
                answer: 1
            },
            {
                q: "What is the main purpose of Git?",
                options: ["To host websites", "To style HTML pages", "To manage and track versions of source code", "To compile JavaScript"],
                answer: 2
            }
        ]
    },
    marketing: {
        title: "Digital Marketing",
        questions: [
            {
                q: "What does SEO stand for?",
                options: ["System Engine Optimization", "Search Engine Optimization", "Social Engagement Operations", "Sales Engagement Optimization"],
                answer: 1
            },
            {
                q: "Which social media platform is primarily known for B2B (Business-to-Business) networking?",
                options: ["TikTok", "Instagram", "Snapchat", "LinkedIn"],
                answer: 3
            },
            {
                q: "What does KPI mean in marketing?",
                options: ["Key Performance Indicator", "Known Product Identifier", "Key Production Index", "Key Product Information"],
                answer: 0
            },
            {
                q: "What is A/B testing?",
                options: ["Testing a website on two different browsers", "Comparing two versions of a webpage or ad to see which performs better", "Running ads in two different countries", "Testing two different payment gateways"],
                answer: 1
            },
            {
                q: "What does CTR stand for in digital advertising?",
                options: ["Cost Through Ratio", "Click-Through Rate", "Click Tag Ratio", "Cost Targeted Rank"],
                answer: 1
            }
        ]
    }
};

// State Variables
let currentTopicKey = "";
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnsweredCurrent = false;

// DOM Elements
const selectionScreen = document.getElementById("selection-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

// Navigation
function switchScreen(screenToShow) {
    selectionScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    
    selectionScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    
    screenToShow.classList.remove("hidden");
    // Small timeout to allow display:block to apply before animating opacity
    setTimeout(() => {
        screenToShow.classList.add("active");
    }, 10);
}

// Select Topic
function selectTopic(topicKey) {
    currentTopicKey = topicKey;
    currentQuestions = quizData[topicKey].questions;
    currentQuestionIndex = 0;
    score = 0;
    
    // Set titles
    document.getElementById("current-topic-badge").innerText = quizData[topicKey].title;
    
    loadQuestion();
    switchScreen(quizScreen);
}

// Load Question
function loadQuestion() {
    hasAnsweredCurrent = false;
    const questionObj = currentQuestions[currentQuestionIndex];
    
    // Update Progress
    document.getElementById("progress-text").innerText = `${currentQuestionIndex + 1} / 5`;
    const progressPercent = ((currentQuestionIndex + 1) / 5) * 100;
    document.getElementById("progress-fill").style.width = `${progressPercent}%`;
    
    // Update Question Text
    document.getElementById("question-text").innerText = questionObj.q;
    
    // Update Options
    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";
    
    questionObj.options.forEach((optionText, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span>${optionText}</span>`;
        btn.onclick = () => selectOption(index, btn);
        optionsContainer.appendChild(btn);
    });
    
    // Hide next button
    document.getElementById("next-btn-container").classList.add("hidden");
}

// Handle Option Selection
function selectOption(selectedIndex, btnElement) {
    if (hasAnsweredCurrent) return; // Prevent multiple clicks
    hasAnsweredCurrent = true;
    
    const questionObj = currentQuestions[currentQuestionIndex];
    const correctIndex = questionObj.answer;
    
    const allOptions = document.querySelectorAll(".option-btn");
    
    // Check answer
    if (selectedIndex === correctIndex) {
        btnElement.classList.add("correct");
        score++;
    } else {
        btnElement.classList.add("incorrect");
        // Highlight correct answer
        allOptions[correctIndex].classList.add("correct");
    }
    
    // Disable all options
    allOptions.forEach(btn => btn.disabled = true);
    
    // Show Next block
    document.getElementById("next-btn-container").classList.remove("hidden");
    
    const nextBtn = document.querySelector("#next-btn-container .btn");
    if (currentQuestionIndex === 4) {
        nextBtn.innerHTML = "See Results &rarr;";
    } else {
        nextBtn.innerHTML = "Next Question &rarr;";
    }
}

// Next Question or Finish
function nextQuestion() {
    if (currentQuestionIndex < 4) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResult();
    }
}

// Show Results
function showResult() {
    document.getElementById("result-topic-badge").innerText = quizData[currentTopicKey].title;
    document.getElementById("final-score").innerText = score;
    
    const feedbackHeading = document.getElementById("feedback-heading");
    const feedbackMessage = document.getElementById("feedback-message");
    
    if (score >= 3) {
        feedbackHeading.innerText = "Great Job!";
        feedbackHeading.style.color = "var(--success)";
        feedbackMessage.innerText = "You should research this field more and continue learning. You have a good understanding of this field.";
    } else {
        feedbackHeading.innerText = "Keep Trying!";
        feedbackHeading.style.color = "var(--error)";
        feedbackMessage.innerText = "You don't seem to have enough knowledge about this field. You should consider choosing another field.";
    }
    
    switchScreen(resultScreen);
    // Try to save result to Firestore (best-effort)
    if (typeof saveResult === 'function') {
        saveResult(currentTopicKey, score)
            .then(() => console.log('Quiz result saved to Firestore'))
            .catch(err => console.error('Failed to save quiz result:', err));
    } else {
        console.warn('saveResult is not available. Make sure Firebase is initialized.');
    }
}

// Actions
function restartQuiz() {
    selectTopic(currentTopicKey);
}

function chooseAnotherField() {
    switchScreen(selectionScreen);
}
