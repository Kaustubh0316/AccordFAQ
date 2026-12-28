
let tabs = document.querySelectorAll(".tab");
let panels = document.querySelectorAll(".panel");
let questions = document.querySelectorAll(".question");

document.getElementById("help-centre").hidden = false;

function showTab(number) {
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].setAttribute("aria-selected", "false");
    tabs[i].setAttribute("tabindex", "-1");
    panels[i].hidden = true;
  }

  tabs[number].setAttribute("aria-selected", "true");
  tabs[number].setAttribute("tabindex", "0");
  panels[number].hidden = false;
}

for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    showTab(i);
  });

  tabs[i].addEventListener("keydown", function (event) {
    let next;

    if (event.key === "ArrowRight") {
      next = i + 1;
    } else if (event.key === "ArrowLeft") {
      next = i - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = tabs.length - 1;
    } else {
      return;
    }

    if (next === tabs.length) next = 0;
    if (next === -1) next = tabs.length - 1;

    event.preventDefault();
    showTab(next);
    tabs[next].focus();
  });
}

function setQuestion(question, isOpen) {
  let answer = document.getElementById(question.getAttribute("aria-controls"));
  question.setAttribute("aria-expanded", isOpen);
  answer.classList.toggle("open", isOpen);
}

for (let i = 0; i < questions.length; i++) {
  questions[i].addEventListener("click", function () {
    let wasOpen = questions[i].getAttribute("aria-expanded") === "true";
    let sameTab = questions[i].closest(".panel").querySelectorAll(".question");

    for (let j = 0; j < sameTab.length; j++) {
      setQuestion(sameTab[j], false);
    }

    if (!wasOpen) {
      setQuestion(questions[i], true);
    }
  });
}
