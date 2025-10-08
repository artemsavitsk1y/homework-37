import { createPerson, Calculator, UserProfile } from './dist/main-2.js';



const person = createPerson('Мария', 28, true);
console.log('Созданная персона:', person);


const calculator = new Calculator();

const sum = calculator.add(5, 10);
console.log('Результат сложения:', sum); 

const product = calculator.multiply(3, 7);
console.log('Результат умножения:', product); 


const profile = UserProfile.createProfile('test@user.com', 'Test User');
console.log('Созданный профиль:', profile);