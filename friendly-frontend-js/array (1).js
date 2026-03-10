// const arr = ['Яблоко', "груша"]

// const arr = [{ a: 3 }, { a: 1 }, { a: 2 }];
// const arr1 = [1, 2, 3,]; // 3

// arr1.unshift()
// arr1.push()
// arr1.pop()
// console.log(arr1)


// // ==

// console.log(arr1.filter(i => i % 2 === 0));

// // for (let i = 0; i < arr1.length; i++) {
// // 	console.log(arr1[i]);
// // }

// // for (let i of arr1) {
// // 	console.log(i*(-1));
// // }

// // arr1.forEach((i) => console.log(i))

// let students = ["Анна", "Иван", "Мария", "Алексей"];
// // console.log(students.length); //4
// // console.log(students[]); //4

// // console.log(`Всего студентов:${students.length}`);
// // console.log(`Первый холоп:${students[0]}`);

// // console.log(`Первый холоп:${students[students.length-1]}`);

// let scores = [85, 92, 78, 95];

// // Сумма баллов
// let sum = 0;

// for (let score of scores) {
// 	sum += score;
// }

// // console.log(`Cр. б. ${sum / scores.length}`)

// const arr2 = [3, 2, 1];

// const arr3 = ["a", "b", "c"];
// const arr4 = ["a", "b", "c"];

// const arr5 = ["Товар супер", "Товар класс", "Калл"];

// const arr6 = [0, 1];
// const arr8 = [0, "aasd", 3234, { a: 4 }];

// // const arr7 = arr6.map(i => {});

// const fruits = [
// 	{ fruit: "apple", price: 10, weight: 20 },
// 	{ fruit: "apple", price: 10, weight: 30 },
// 	{ fruit: "banana", price: 10, weight: 55 },
// 	{ fruit: "banana", price: 10, weight: 6 },
// ];

// const result = fruits.reduce((acc, item) => {
// 	return {
// 		weight: acc.weight + item.weight,
// 		price: acc.price + item.price
// 	};
// }, { weight: 0, price: 0 }); // Начальное значение здесь!


// console.log(result);


// const arr10 = [00,00,00]

// console.log(arr10.join(":"))


// function makeNegative(num) {
//   return num.toString()
// }
// console.log(makeNegative(1));


// const logAddress = ({
// 	city, street, houseNumber, aparatmentNumber
// }) => {
// 	console.log(`
// 		Адресс:
// 		г.${city}, ул.${street}, д.${houseNumber}, кв. ${aparatmentNumber}
// 		`);
// }
// logAddress({
// 	city: 'москва',
// 	street: 'пушкина',
// 	houseNumber: '21',
// 	aparatmentNumber: '414',
// })

// const item = {
// 	title: "phone",
// 	fullPrice: 100,
// 	calculatePrice(discountPercent = 0) {
// 		console.log(this.fullPrice - discountPercent/100 * this.fullPrice);
// 	}
// }
// item.calculatePrice(20)

// call apply bind
// function calcDiscount(age) {
// 	if (age>65){
// 		console.log(this.price / 2)
// 	} else{
// 	console.log(this.price);
// 	}
// }
// const item = {title: "phone", price: 1000}
// calcDiscount.call(item, 30);
// calcDiscount.apply(item, [30]); //apply

// const calcWistBind = calcDiscount.bind(item, 30);
// calcWistBind() это с бинд он только привязывет к функции контекст и сохраняет ее 

//new
// function CreateItem(title, price){
// 	this,title = title
// 	this.price = price
// 	// console.log(this);
// }
// const item2 = new CreateItem("phone", 250);
// const item3 = new CreateItem("phone", 500);
// const item1 = new CreateItem("phone", 100); // функция клнструктор this объект созданный функцией
// console.log(item1, item2, item3);

//=> нет своего this от внешней только
// const obj = {
// 	getThis1: function(){
// 		console.log(this);
// 	},
//   getThis2: () => {
// 		console.log(this);
// 	}
// }
// obj.getThis1()
// obj.getThis2()

// const.toFixed(x) округляет цисло, x = после запятой сколько чисел
// const.toPrecision(x) округляет цисло, x = начиная с самого числа а не после запятой сколько чисел

// Math.random() случайное число
// Math.abs(-1) все числа становтяся положительными
// Math.pow(2, 10) возведение числа в степень 2^10 = 1024
// Math.sqrt(16) квадратный корень = 4
// Math.cbrt(125) куб корень = 5
// Math.min.max(...num) самое большое и мальное число массива чтоб добавть массив нужен spread оператор ...num
// Math.round()округляет по стандарту
// Math.floor() в низ до ближ целого
// Math.ceil()до ближ целлоого вверх
// Math.trunc() округление ближе к 0 типо полож вних отриц вверх
// parseInt(100px) для разных единиц измерений только целые
// parseFloat(100px) тоже самое только с дробными

// const.trim() обрезает пробелы строки
// также есть const.trimStart trimEnd
// const str = 'JavaScript'
// console.log(str.substring(0, 4)); // выведет Java
// тайже .slice но обрабатывает отриц игдексы
// repit повтор стороки
// .replace меняет подскроки (подстрока в строке, заменяемое слово) такж еесть replaceall
// split() перевод строки в массив

// function positiveSum(arr) {
  
// }

// const solution = (str) => str.split().reverse().toString()