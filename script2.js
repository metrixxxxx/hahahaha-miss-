const questions = [
    {
        question: "How many colors are present in a rainbow?",
        choices: ["2", "17", "33", "7"],
        answer: 3
    },
    {
        question: "What is Freud's full name?",
        choices: ["Freud Mayweather", "Freud Alvarez", "Sigmund Freud", "Karlster Freud"],
        answer: 2
    },
    {
        question: "When is carl Jung's Birthday?",
        choices: ["april 14 2006", "December 17, 2000", "July 26, 1875", "tite"],
        answer: 2
    },
    {
        question: "miss mo na? haha",
        choices: ["opo haha", "yes na yes", "omsim", "ofc"],
        answer: 2
    },
    {
        question: "miss kaba? haha",
        choices: ["aww", "sakit haha", "sana penatai na lang aku", "agoi"],
        answer: 2
    }
];

const choicesContainer = document.querySelector(".choices");
const greettings = document.getElementById("greet");
const finish = document.getElementById("next")


let currentQuestionIndex = 0;

const questionEl = document.getElementById("question");
const choiceButtons = document.querySelectorAll(".choice");
const nextBtn = document.getElementById("next");

function loadQuestion() {

    const current = questions[currentQuestionIndex];

    questionEl.innerText = current.question;

    choiceButtons.forEach((btn, index) => {
        btn.innerText = current.choices[index];

        btn.onclick = () => checkAnswer(index);
    });
}

function checkAnswer(selectedIndex) {
    const correctIndex = questions[currentQuestionIndex].answer;

    if (selectedIndex === correctIndex) {
        alert("Correct!");
        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            questionEl.innerText = "Quiz Finished! Congats";
            choicesContainer.style.display = "none";
            greettings.style.display = "none";
            finish.style.display = "block";
        }

    } else {
        alert("Wrong!");
    }
}

function missuhaha()
{
    window.location.href = "missu.html";
}
    


loadQuestion();



