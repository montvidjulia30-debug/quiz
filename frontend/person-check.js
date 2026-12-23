import { Person } from "./person.js";

const person1 = new Person('Иван', 'Иванов', '03-30-1998');
const person2 = new Person('Анна', 'Петрова', '05-12-2000');

console.log(person1.getFullName());
console.log(person1.birthday);
console.log(person1.getAge());

console.log(person2.getFullName());
console.log(person2.birthday);
console.log(person2.getAge());