import {UrlManager} from "../utils/url-manager.js";
import {Auth} from "../services/auth.js";
import {CustomHttp} from "../services/custom-http.js";
import config from "../../config/config.js";

export class CorrectAnswers {

    constructor() {
        this.quiz = null;
       this.userResult = null;
        this.questionsContainer = null;

        const routeParams = UrlManager.getQueryParams();
        const id = routeParams.id;
        const userInfo = Auth.getUserInfo();
        if (!userInfo) {
            location.href = '#/login';
            return;
        }
        if (!id) {
            location.href = '#/choice';
            return;
        }
        document.getElementById('user-email').innerText = localStorage.getItem('userEmail');

        this.questionsContainer = document.createElement('div');
        this.questionsContainer.id = 'questions';
        document.querySelector('.main .container').appendChild(this.questionsContainer);


        console.log(document.getElementById('content').innerHTML);
        console.log(document.querySelector('.main .container'));

        this.loadResult(id, userInfo);

    }

    async loadResult(id, userInfo) {
        try {
            const result = await CustomHttp.request(
                config.host + '/tests/' + id + '/result/details?userId=' + userInfo.userId
            );

            if (result) {
                if (result.error) {
                    throw new Error(result.error);
                }

                console.log('request result', result);

                this.quiz = result.test;
                document.getElementById('test-title').innerText = this.quiz.name;
                console.log(this.quiz);
                this.showQuestions();
            }
        } catch (error) {
            console.log(error);
        }

    }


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




            question.answers.forEach(answer => {
                const optionElement = document.createElement('div');
                optionElement.className = 'test-question-option';


                const inputId = 'answer-' + answer.id;
                const inputElement = document.createElement('input');
                inputElement.type = 'radio';
                inputElement.id = inputId;
                inputElement.name = 'question-' + question.id;
                inputElement.disabled = true;

                if (answer.correct === true) {
                    inputElement.checked = true;
                    optionElement.classList.add('correct');
                } else if (answer.correct === false) {
                    inputElement.checked = true;
                    optionElement.classList.add('incorrect');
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

    }
}


