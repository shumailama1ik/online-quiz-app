var quizDb = [
    {
        q1: "Q1: What is the full form of HTML?",
        opt1: "Hyper Text Markup Language",
        opt2: "Hyper To My Land",
        opt3: "Hello to My Laptop",
        opt4: "Hyper Text Mean Language",
        answer: "ans1"
    },
    {
        q1: "Q2: What is the full form of CSS?",
        opt1: "Cascading Style Sheet",
        opt2: "Colorful Style Syntax",
        opt3: "Cover Style Sheet",
        opt4: "Cascading Sort Sheet",
        answer: "ans1"
    },
    {
        q1: "Q3: JavaScript is primarily used for?",
        opt1: "Making web pages interactive",
        opt2: "Styling web pages",
        opt3: "Structuring web pages",
        opt4: "Database management only",
        answer: "ans1"
    },
    {
        q1: "Q4: Which of the following is NOT a programming language?",
        opt1: "C++",
        opt2: "Java",
        opt3: "English",
        opt4: "Python",
        answer: "ans3"
    },
    {
        q1: "Q5: What does DOM stand for?",
        opt1: "Document Object Model",
        opt2: "Data Object Management",
        opt3: "Display Output Mode",
        opt4: "Document Order Model",
        answer: "ans1"
    },
    {
        q1: "Q6: Which tag is used to link an external CSS file?",
        opt1: "<script>",
        opt2: "<link>",
        opt3: "<style>",
        opt4: "<css>",
        answer: "ans2"
    },
    {
        q1: "Q7: Which company developed React?",
        opt1: "Google",
        opt2: "Microsoft",
        opt3: "Meta (Facebook)",
        opt4: "Amazon",
        answer: "ans3"
    },
    {
        q1: "Q8: In CSS, which property controls text size?",
        opt1: "text-style",
        opt2: "font-size",
        opt3: "text-size",
        opt4: "font-style",
        answer: "ans2"
    },
    {
        q1: "Q9: What does 'API' stand for?",
        opt1: "Application Programming Interface",
        opt2: "Applied Program Instruction",
        opt3: "Advanced Programming Index",
        opt4: "Application Process Integration",
        answer: "ans1"
    },
    {
        q1: "Q10: Which HTTP method is typically used to submit form data?",
        opt1: "GET only",
        opt2: "POST",
        opt3: "DELETE",
        opt4: "HEAD",
        answer: "ans2"
    }
];

var ques = document.querySelector("#ques");
var op1text = document.querySelector("#op1text");
var op2text = document.querySelector("#op2text");
var op3text = document.querySelector("#op3text");
var op4text = document.querySelector("#op4text");

var op1 = document.querySelector("#op1");
var op2 = document.querySelector("#op2");
var op3 = document.querySelector("#op3");
var op4 = document.querySelector("#op4");
var labels = { ans1: op1, ans2: op2, ans3: op3, ans4: op4 };

var similar = document.querySelectorAll(".similar");
var btn = document.querySelector("#btn");
var box2 = document.querySelector("#box2");
var hint = document.querySelector("#hint");
var qnum = document.querySelector("#qnum");
var qtotal = document.querySelector("#qtotal");
var progressFill = document.querySelector("#progressFill");
var liveScore = document.querySelector("#liveScore");
var boxParent = document.querySelector(".box");

var count = 0;
var marks = 0;
var locked = false; // true after an answer has been submitted for current question

qtotal.innerText = quizDb.length;

function setter() {
    locked = false;
    qnum.innerText = count + 1;
    progressFill.style.width = (((count) / quizDb.length) * 100) + "%";
    ques.innerText = quizDb[count].q1;
    op1text.innerText = quizDb[count].opt1;
    op2text.innerText = quizDb[count].opt2;
    op3text.innerText = quizDb[count].opt3;
    op4text.innerText = quizDb[count].opt4;

    Object.values(labels).forEach((lab) => {
        lab.classList.remove("correct", "wrong", "locked");
    });
    similar.forEach((e) => (e.checked = false));

    btn.innerText = (count === quizDb.length - 1) ? "FINISH" : "SUBMIT";
    btn.disabled = false;
    hint.innerText = "Select an option to continue";
}

setter();

function selectMcq() {
    var store;
    similar.forEach((e) => {
        if (e.checked) {
            store = e.id;
        }
    });
    return store;
}

btn.addEventListener("click", () => {
    if (locked) return; // answer already revealed, waiting isn't needed since we auto flip below

    var result = selectMcq();

    if (!result) {
        hint.innerText = "⚠ Please select an option first";
        hint.style.color = "var(--red)";
        return;
    }

    hint.style.color = "";
    var correctAns = quizDb[count].answer;

    // Reveal correct/wrong styling
    labels[correctAns].classList.add("correct");
    if (result !== correctAns) {
        labels[result].classList.add("wrong");
    } else {
        marks++;
    }
    liveScore.innerText = marks;

    Object.values(labels).forEach((lab) => lab.classList.add("locked"));
    locked = true;

    setTimeout(() => {
        count++;
        if (count < quizDb.length) {
            setter();
        } else {
            showResult();
        }
    }, 850);
});

function showResult() {
    progressFill.style.width = "100%";
    var total = quizDb.length;
    var pct = Math.round((marks / total) * 100);

    var grade;
    if (pct === 100) grade = "🏆 Perfect Score";
    else if (pct >= 80) grade = "🔥 Elite Level";
    else if (pct >= 60) grade = "💪 Solid Effort";
    else if (pct >= 40) grade = "📘 Keep Practicing";
    else grade = "🌱 Just Getting Started";

    boxParent.querySelector("ul").style.display = "none";
    boxParent.querySelector("h1").style.display = "none";
    btn.style.display = "none";

    box2.classList.add("final");
    box2.innerHTML = `
        <h2>You scored ${marks} / ${total} (${pct}%)</h2>
        <span class="grade">${grade}</span>
        <button class="restart-btn" id="restartBtn">Restart Quiz</button>
    `;

    document.querySelector("#restartBtn").addEventListener("click", () => {
        location.reload();
    });
}
