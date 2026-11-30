(function () {
    const CorrectAnswers = {
        quiz: null,
        rightAnswers: null,
        userResult: null,
        questionsContainer: null,

        init() {
            const url = new URL(location.href);
            const id = url.searchParams.get('id');

            this.questionsContainer = document.createElement('div');
            this.questionsContainer.id = 'questions';
            document.querySelector('.main .container').appendChild(this.questionsContainer);


            const xhr = new XMLHttpRequest();
            xhr.open('GET', 'https://testologia.ru/get-quiz?id=' + id, false);
            xhr.send();

            if (xhr.status === 200 && xhr.responseText) {
                try {
                    this.quiz = JSON.parse(xhr.responseText);
                } catch (e) {
                    location.href = 'index.html';
                    return;
                }


                const rightAnswersXhr = new XMLHttpRequest();
                rightAnswersXhr.open('GET', 'https://testologia.ru/get-quiz-right?id=' + id, false);
                rightAnswersXhr.send();

                if (rightAnswersXhr.status === 200 && rightAnswersXhr.responseText) {
                    this.rightAnswers = JSON.parse(rightAnswersXhr.responseText);

                }
                this.userResult = JSON.parse(localStorage.getItem('userResult'));

                this.showQuestions();
            } else {
                location.href = 'index.html';
            }
        },

        showQuestions() {
            this.quiz.questions.forEach((question, index) => {
                const questionElement = document.createElement('div');
                questionElement.className = 'test-question';

                const questionTitleElement = document.createElement('div');
                questionTitleElement.className = 'test-question-title';
                questionTitleElement.innerHTML = '<span>Вопрос ' + (index + 1) + ':</span> ' + question.question;

                questionElement.appendChild(questionTitleElement);
                const optionsElement = document.createElement('div');
                optionsElement.className = 'test-question-options';

                const chosenOption = this.userResult.find(item => item.questionId === question.id);
                const correctAnswerId = this.rightAnswers[index];


                question.answers.forEach(answer => {
                    const optionElement = document.createElement('div');
                    optionElement.className = 'test-question-option';


                    const inputId = 'answer-' + answer.id;
                    const inputElement = document.createElement('input');
                    inputElement.type = 'radio';
                    inputElement.id = inputId;
                    inputElement.name = 'question-' + question.id;
                    inputElement.disabled = true;

                    if (chosenOption && chosenOption.chosenAnswerId === answer.id) {
                        inputElement.checked = true;

                        if (chosenOption.chosenAnswerId === correctAnswerId) {
                            optionElement.classList.add('correct');
                        } else {
                            optionElement.classList.add('incorrect');
                        }
                    }

                    const labelElement = document.createElement('label');
                    labelElement.setAttribute('for', inputId);
                    labelElement.innerText = answer.answer;

                    optionElement.appendChild(inputElement);
                    optionElement.appendChild(labelElement);

                    optionsElement.appendChild(optionElement);
                });

                questionElement.appendChild(optionsElement);
                this.questionsContainer.appendChild(questionElement);
            });
        },
    };

    CorrectAnswers.init();
})();