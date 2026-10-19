import { questionquiz } from "./questionbank.js";

var question = document.getElementById("question");
var options = document.getElementById("options");

var currentQuestion = 0;
var score = 0;

function loadQuestion() {

    var questionData = questionquiz[currentQuestion];

    question.innerHTML =
        "<h2>" +
        (currentQuestion + 1) +
        ". " +
        questionData.question +
        "</h2>";

    options.innerHTML = "";

    for (var i = 0; i < questionData.options.length; i++) {

        var button = document.createElement("button");

        button.classList.add("btn");

        button.innerHTML = questionData.options[i].text;

        button.setAttribute(
            "data-correct",
            questionData.options[i].correct
        );

        button.addEventListener("click", function () {

            if (this.getAttribute("data-correct") == "true") {
                score++;
            }

            currentQuestion++;

            if (currentQuestion < questionquiz.length) {
                loadQuestion();
            } else {

                question.innerHTML =
                    "<h2>Quiz Finished!</h2>" +
                    "<h3>Your Score: " +
                    score +
                    " / " +
                    questionquiz.length +
                    "</h3>";

                options.innerHTML = "";
            }
        });

        options.appendChild(button);
    }
}

loadQuestion();