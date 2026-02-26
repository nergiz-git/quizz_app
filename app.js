const questions = [
    {
        question: "Azərbaycanın paytaxtı hansı şəhərdir?",
        answers: [
            { text: "Bakı", valid: true },
            { text: "Gəncə", valid: false },
            { text: "Şəki", valid: false },
            { text: "Sumqayıt", valid: false }
        ]
    },
    {
        question: "Dünyanın ən uzun çayı hansıdır?",
        answers: [          
            { text: "Amazon", valid: false },
            { text: "Yangtze", valid: false },
            { text: "Mississippi", valid: false },
            { text: "Nil", valid: true }
        ]
    },
    {
        question: "Azərbaycan hansı ildə müstəqilliyini elan etdi?",
        answers: [            
            { text: "1990", valid: false },
            { text: "1991", valid: true },
            { text: "1989", valid: false },
            { text: "2000", valid: false }
        ]
    },
    {
        question: "Dünyada ən çox danışılan ana dil hansıdır?",
        answers: [         
            { text: "İngilis", valid: false },
            { text: "Mandarin", valid: true },
            { text: "Hind", valid: false },
            { text: "İspan", valid: false }
        ]
    },
    {
        question: "Dünyanın ən kiçik ölkəsi hansıdır?",
        answers: [
            { text: "Monako", valid: false },
            { text: "San Marino", valid: false },
            { text: "Lixtenşteyn", valid: false },
            { text: "Vatikan", valid: true },
        ]

    },
    {
        question: "Hansı ölkə “land of the rising sun” kimi tanınır?",
        answers: [
            { text: "Çin", valid: false },
            { text: "Koreya", valid: false },
            { text: "Yaponiya", valid: true },
            { text: "Hindistan", valid: false }
        ]
    },
    {
        question: "Hansı dəniz dünya üzrə ən duzlu sayılır?",
        answers: [
            { text: "Qara dəniz", valid: false },
            { text: "Qırmızı dəniz", valid: false },
            { text: "Aral dənizi", valid: false },
            { text: "Ölü dəniz", valid: true }
        ]
    },
    {
        question: "FIFA 2022 futbol üzrə dünya çempionu hansı ölkədir?",
        answers: [
            { text: "Argentina", valid: true },
            { text: "Fransa", valid: false },
            { text: "Braziliya", valid: false },
            { text: "Almaniya", valid: false }
        ]
    },
    {
        question: "JavaScript hansı il yaradılıb?",
        answers: [
            { text: "1990", valid: false },
            { text: "2000", valid: false },
            { text: "1995", valid: true },
            { text: "1985", valid: false }
        ]
    },
    {
        question: "Azərbaycanın ən böyük gölü hansıdır?",
        answers: [
            { text: "Göygöl", valid: false },
            { text: "Maralgöl", valid: false },
            { text: "Ağgöl", valid: false },
            { text: "Xəzər dənizi", valid: true },
        ]
    }
];

const quizBox = document.getElementById("quizBox");

questions.forEach((q, index) => {
    let template = `
        <div class="qa_set ${index === 0 ? "active" : ""}">
            <h4>${index + 1}. ${q.question}</h4>
            ${q.answers.map(a => `
                <div class="qa_ans_row">
                    <input type="radio" name="q${index}" valid="${a.valid ? "true" : "false"}">
                    <span>${a.text}</span>
                </div>
            `).join("")}
        </div>
    `;
    quizBox.innerHTML += template;
});


quizBox.innerHTML += `
    <div class="qa_set">
        <h4>Your total Score: <span id="totalScore">0</span> out of 100</h4>
    </div>
`;



let skip = document.getElementById("skip");
let score = document.getElementById("score");
let totalScore = document.getElementById("totalScore");
let countdown = document.getElementById("countdown");

let qaSet = document.querySelectorAll(".qa_set");
let qaAnsRow = document.querySelectorAll(".qa_set .qa_ans_row input");

let count = 0;
let scoreCount = 0;
let duration = 0;



skip.addEventListener("click", function () {
    duration = 0;
    step();
});



qaAnsRow.forEach(function (item) {
    item.addEventListener("click", function () {


        let parentSet = this.closest('.qa_set');
        parentSet.querySelectorAll('.qa_ans_row').forEach(row => {
            row.classList.remove('correct', 'wrong');
        });


        let valid = this.getAttribute("valid") === "true";

        if (valid) {
            scoreCount += 10;
            this.parentElement.classList.add('correct');
        } else {
            this.parentElement.classList.add('wrong');
        }


        score.innerHTML = scoreCount;
        totalScore.innerHTML = scoreCount;

        setTimeout(function () {
            duration = 0;
            step();
        }, 500);
    });
});


function step() {
    count++;

    duration = 0;

    qaSet.forEach(item => item.classList.remove("active"));

    if (count < qaSet.length) {
        qaSet[count].classList.add("active");
    }

    if (count === qaSet.length - 1) {
        skip.style.display = "none";
        clearInterval(durationTime);
        countdown.innerHTML = 0;
    }
}

let durationTime = setInterval(function () {
    duration += 1;
    countdown.innerHTML = duration;

    if (duration === 10) {
        duration = 0;
        step();
    }
}, 1000);
