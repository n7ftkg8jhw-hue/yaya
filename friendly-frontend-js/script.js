"use strict"; //строгий режим

// УРОК №1
/*console.log('Привет');

console.log(123);

console.log(
	'Привет again',
	555,
	'something' );
*/

// УРОК №2 "ПЕРЕМЕННЫЕ В JS, СТРОГИЙ РЕЖИМ"

//console.log(message) //ошибка с let

/*let message = 'Привет'
console.log(message)
message = 'ПОКА'
console.log(message)*/

/*const name = 'Александр' //нельзя переопределить 
const admin = name 
console.log(admin)*/

// УРОК №3 "ТИПЫ ДАННЫХ"

// Number — числовые значения (целые или с плавающей точкой).
// String — текст, заключённый в одинарные или двойные кавычки.
// Boolean — логическое значение (true или false).
// Null — указывает на отсутствие значения.
// Undefined — указывает, что значение не установлен
// Symbol — уникальное значение, часто используется как ключ объекта.
// BigInt — для представления очень больших целых чисел.

// УРОК №3 "МАТЕМАТИКА"
// console.log(2+2)
// console.log(10-1)
// console.log(5*10)
// console.log(100/25)

// console.log(2**10) // СТЕПЕНЬ

// console.log(13 % 5) // ОСТАТОК 3
// console.log(-10) // УНАРНЫЙ ОПЕРАТОР ДЕЛАЕТ ЧИСЛО - ИЛИ + ТАКЖЕ СЛИТНО С ЧИСЛОМ НО НЕ ТОЛЬКО  ПРИМЕР : console.log(+'3' + +'5') БУДЕТ 8 ТК ПЕРЕНАЗНАЧИЛИ СТРОКУ В ЧИСЛО

// function getAgeType(age) {
// 	if (typeof age !== 'number'){
// 		return 'Возраст указан некорректно'}
//   if (age < 1 || age > 125) {
// 		return 'Такого возраста не может быть!'
// 	}
// 	if (age <18){
// 		return 'Несовершеннолетний'
// 	}
// 	return 'взрослый'
// }
// console.log(getAgeType(30)) //взрослый

// function getSecretMessage(name) {
// 	if (!name) return
// 	return `о, а я тебя знаю! ты же ${name}`
// }
// console.log(
// 	getSecretMessage('петя')
// )

// console.log( sum(2,3))

// function makeNegative(num) {
// 	if (num > 0) {
// 		return -+num;
// 	}
// 	if (num === 0) {
// 		return num;
// 	} else {
// 		return num;
// 	}
// }
// console.log(makeNegative(-0));


// const obj1 = {
// 	name: 'алекс',
// 	age: 28,
// }

// const obj2 = {
// 	name: 'алекс',
// 	age: 
// }

// const areObjectsEqual = (a, b) =>{
// 	const keys1 = Object.keys(a)
// 	const keys2 = Object?.keys(b)
// 	console.log(keys1)
// 	console.log(keys2)
// }
// areObjectsEqual(obj1, obj2)

const removeChar = (str) => str.join('').shift().pop().toString('')
console.log();
