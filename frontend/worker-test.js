import { Worker } from "./worker.js";




const worker1 = new Worker('Petr', 'Petrov', '03-30-1998', 'Manager');
const worker2 = new Worker('Ted', 'Brown', '05-12-2008', 'Assistant');
const worker3 = new Worker('Helen', 'Smith', '06-18-2005', 'IT-specialist');
const worker4 = new Worker('Jane', 'Black', '10-15-1991', 'Engineer');
const worker5 = new Worker('Irina', 'Zwegh', '02-05-2003', 'Service engineer');

worker1.rate = 1500;
worker2.rate = 1100;
worker3.rate = 3000;

worker1.addDays(10);
worker1.addDays(-2);
worker1.addDays(50);

worker2.addDays(15);
worker2.addDays(5);

worker3.addDays(20);
worker3.addDays(10);

worker4.addDays(8);
worker4.addDays(12);

worker5.addDays(25);
worker5.addDays(3);

console.log(`${worker1.getFullName()} - ${worker1.getSalary()} рублей`);
console.log(`${worker2.getFullName()} - ${worker2.getSalary()} рублей`);
console.log(`${worker3.getFullName()} - ${worker3.getSalary()} рублей`);
console.log(`${worker4.getFullName()} - ${worker4.getSalary()} рублей`);
console.log(`${worker5.getFullName()} - ${worker5.getSalary()} рублей`);

Worker.whoWorkedMore(worker1, worker2, worker3, worker4, worker5);
Worker.whoIsYounger(worker1, worker2, worker3, worker4, worker5);