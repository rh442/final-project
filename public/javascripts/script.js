function toggleAnswer(button) {
    let answer = button.previousElementSibling;

    if (answer.style.display === "none") {
        answer.style.display = "block";
        button.innerHTML = "Hide Answer";
    } else {
        answer.style.display = "none";
        button.innerHTML = "Show Answer";
    }
}