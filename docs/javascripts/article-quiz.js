(() => {

    let quizCounter = 0;

    function initializeQuizzes() {

        document.querySelectorAll(".article-quiz")
            .forEach(quiz => {

                if (quiz.dataset.quizReady) return;

                const title = quiz.querySelector(".admonition-title");
                const source = quiz.querySelector(":scope > ol");

                const paragraphs = Array.from(
                    quiz.querySelectorAll(":scope > p")
                );

                const answer = paragraphs.find(p =>
                    /^Answer:\s*\d+(?:\s*,\s*\d+)*\s*$/i
                        .test(p.textContent.trim())
                );

                const explanation = paragraphs.find(p =>
                    /^Explanation:/i.test(p.textContent.trim())
                );

                if (!title || !source || !answer || !explanation) return;

                const options = Array.from(source.children);

                const correctAnswers = new Set(
                    answer.textContent
                        .replace(/^Answer:\s*/i, "")
                        .split(",")
                        .map(value => Number(value.trim()))
                );

                if (
                    options.length < 2 ||
                    !correctAnswers.size ||
                    [...correctAnswers].some(
                        value => value < 1 || value > options.length
                    )
                ) return;

                const explanationText = explanation.textContent
                    .replace(/^Explanation:\s*/i, "")
                    .trim();

                const multipleAnswers = correctAnswers.size > 1;

                const quizId = `article-quiz-${++quizCounter}`;

                title.id = `${quizId}-title`;

                const choices = document.createElement("fieldset");

                choices.className = "quiz-options";

                choices.setAttribute(
                    "aria-labelledby",
                    title.id
                );

                const feedback = document.createElement("div");

                feedback.className = "quiz-feedback";
                feedback.setAttribute("role", "status");
                feedback.setAttribute("aria-live", "polite");

                const checkButton = document.createElement("button");

                checkButton.type = "button";
                checkButton.className = "quiz-check-answer";
                checkButton.textContent = "Check answer";
                checkButton.disabled = true;

                function clearFeedback() {

                    choices.querySelectorAll(".quiz-option")
                        .forEach(label => {
                            label.classList.remove(
                                "is-correct",
                                "is-incorrect"
                            );
                        });

                    feedback.textContent = "";
                    delete feedback.dataset.result;
                }

                function evaluateAnswer() {

                    clearFeedback();

                    const selected = new Set(
                        Array.from(
                            choices.querySelectorAll("input:checked")
                        ).map(input => Number(input.value))
                    );

                    const isCorrect =
                        selected.size === correctAnswers.size &&
                        [...correctAnswers].every(
                            value => selected.has(value)
                        );

                    choices.querySelectorAll("input:checked")
                        .forEach(input => {

                            const label = input.closest(".quiz-option");

                            label.classList.add(
                                correctAnswers.has(Number(input.value))
                                    ? "is-correct"
                                    : "is-incorrect"
                            );

                        });

                    feedback.dataset.result =
                        isCorrect ? "correct" : "incorrect";

                    feedback.textContent = isCorrect
                        ? `Correct! ${explanationText}`
                        : multipleAnswers
                            ? "Not quite. Select all correct answers and try again."
                            : "Incorrect. Try again.";
                }

                options.forEach((option, index) => {

                    const label = document.createElement("label");

                    label.className = "quiz-option";

                    const input = document.createElement("input");

                    input.type = multipleAnswers
                        ? "checkbox"
                        : "radio";

                    input.name = quizId;
                    input.value = index + 1;

                    const text = document.createElement("span");

                    text.textContent = option.textContent.trim();

                    label.append(input, text);
                    choices.appendChild(label);

                    input.addEventListener("change", () => {

                        if (multipleAnswers) {

                            clearFeedback();

                            checkButton.disabled =
                                !choices.querySelector("input:checked");

                        } else {

                            evaluateAnswer();

                        }

                    });

                });

                if (multipleAnswers) {

                    const hint = document.createElement("div");

                    hint.className = "quiz-hint";
                    hint.textContent = "Select all that apply.";

                    quiz.append(hint, choices, checkButton);

                    checkButton.addEventListener(
                        "click",
                        evaluateAnswer
                    );

                } else {

                    quiz.appendChild(choices);

                }

                quiz.appendChild(feedback);

                source.hidden = true;
                answer.hidden = true;
                explanation.hidden = true;

                quiz.dataset.quizReady = "true";
                quiz.classList.add("quiz-ready");
                // Make the quiz collapsible

                const fold = document.createElement("details");

                fold.className = "quiz-fold";

                const summary = document.createElement("summary");

                summary.className = "quiz-fold-title";
                summary.textContent = title.textContent.trim();
                summary.id = title.id;

                title.removeAttribute("id");
                title.hidden = true;

                quiz.before(fold);

                fold.append(summary, quiz);

            });
    }

    if (typeof document$ !== "undefined") {

        document$.subscribe(initializeQuizzes);

    } else if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeQuizzes
        );

    } else {

        initializeQuizzes();

    }

})();