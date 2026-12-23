import { Person } from "./person.js";

export class Worker extends Person {
    position;
    #rate;
    #days;

    constructor(firstName, lastName, birthday, position) {
         super(firstName, lastName, birthday);
         this.position = position;
         this.#rate = 1000;
         this.#days = 0;

    }

    get rate(){
        return this.#rate;
    }

    set rate(value) {
        if (typeof value === 'number' && value >= 1000){
            this.#rate = value;
        } else {
            console.error("Ставка не корректна");
        }
    }

    addDays(days) {
        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth();
        const dayInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

        if (typeof days === 'number' && days > 0 && this.#days + days <= dayInMonth){
            this.#days += days;
        }else {
            console.log("Некорректное количество дней")
        }

    }

    getSalary() {
        let salary = this.rate * this.#days;
        const parts = this.birthday.split('-');

        const today = new Date();
        const month = Number(parts[0]) - 1;
        const currentMonth = today.getMonth();

        if (month === currentMonth) {
            salary += salary * 0.1;
        }

        return salary;
    }

    static whoWorkedMore(...workers) {
        const maxDays = Math.max(...workers.map(worker => worker.#days));
        workers.forEach(worker => {
            if (worker.#days === maxDays) {
                console.log(`Больше всех отработал ${worker.getFullName()}. Количество рабочих дней — ${worker.#days}.`);

            }

        });

    }

    static whoIsYounger(...workers) {
        const minAge = Math.min(...workers.map(worker => Number(worker.getAge().split(' ')[0])));

        workers.forEach(worker => {
            if (Number(worker.getAge().split(' ')[0]) === minAge) {
                console.log(worker.getFullName(), worker.getAge());
            }
        });
    }



}



