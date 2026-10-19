// Selecting all question elements
const questions = document.querySelectorAll(".question");

questions.forEach(function (question) {
  const btn = question.querySelector(".question-btn");

  btn.addEventListener("click", function () {
    // Close other open questions when one is clicked
    questions.forEach(function (item) {
      if (item !== question) {
        item.classList.remove("show-text");
      }
    });

    // Toggle current question
    question.classList.toggle("show-text");
  });
});