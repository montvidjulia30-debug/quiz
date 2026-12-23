export class Person {

    #birthday;

    constructor(firstName, lastName, birthday) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.#birthday = birthday;
    }

    get birthday() {
        return this.#birthday;
    }

    getFullName() {
        return this.firstName + ' ' + this.lastName;
    }

    getAge() {
        const parts = this.#birthday.split('-');

        const month = Number(parts[0]);
        const day = Number(parts[1]);
        const year = Number(parts[2]);

        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth() + 1;
        const currentDay = today.getDate();

        let age = currentYear - year;

        if (currentMonth < month || (currentMonth === month && currentDay < day)) {
            age--;
        }

        const lastTwoDigits = age % 100;
        const lastDigit = age % 10;

        let word = 'лет';

        if (lastTwoDigits < 11 || lastTwoDigits > 14) {
            if (lastDigit === 1) {
                word = 'год';
            } else if (lastDigit >= 2 && lastDigit <= 4) {
                word = 'года';
            }
        }

        return `${age} ${word}`;
    }

}