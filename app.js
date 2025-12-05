
// Ініціацлізація - надання початкового значення
let _name="Valentyn"; 

console.log(_name);

// Оголошення без ініціалізації - тоді змінна має значення undefined
let surname; 
console.log(surname);


// Оголошення кількох змінних 
let mx = 0, my = 0, ml = 0, mr = 0;

console.log(mx, my, ml, mr );


// Константи 
const SERIAL_NUMBER = "90389479820";
// SERIAL_NUMBER = 0;


const masiv = [44, 66, 99, 0, "hn"];
masiv[0] = 100;

console.log(masiv);



// ------------------------ Типи Даних JS -------------------------------- 
// Primitives  - не змінювані 


		/*
			String
			Number
			BigInt
			Boolean
			Undefined
			Null
			Symbol
		*/


// Object - Mutable - змінюються
	  /*
			Object
			Array
			Function
			Date
		*/


// Null 
let masiv2 = null; // вказуємо явно що змінна містить порожнє значення




// ----------------- Numbers ----------------
// Літерал 0.5 , 121
let num = 0.3, num_2 = 89;


// NaN  (not a number)   Infinity   -Infinity
let notNumber = num_2/"uiwero"; 
console.log(notNumber);


let string_num = "800";
console.log(typeof string_num, string_num);


// Спосіб 1 
string_num = Number(string_num);

// Спосіб 2
string_num = +string_num;
console.log(typeof string_num, string_num);



// ----------------- BigInt ------------------
// Літерал 90n
let bigNum = 90000000000000000000003738n;
console.log(bigNum - 90n);


// ----------------- Boolean ----------------
// Літерали  true false     1   0
let bool1 = true;
let bool2 = false;

let bool3 = Boolean("");

console.log(bool1, bool2);

console.log("Перетворення в boolean", bool3);


//------------------- String -------------------
// Літерали   "text"  'text'  `text ${bool3}`
 
let user = "Norman";
let company = 'OpenAi';
let lang = "python";
let num_3 = "3";

let greating = `Hello ${user}, glad to see you in ${company}`
console.log(greating);

// \n - перенос рядка \t - табуляція в тексті
let citation = "We are \"good\" 'to' \n \t go and backslash \\";
console.log(citation);


// Математичні операції між стрічками та числами
let result1 = 50 + num_3;

console.log(typeof result1, result1);

//---------------- Порівняння стрічок та чисел --------------

//  не строге порівняння ==
console.log( 10 == "10"); // true
// строге порівняння ===
console.log( 10 === "10");  // false


// ----------------- Математичні операції -------------------
let m1 = 9*2; //18
let m2 = 9/2; // 4.5

let m3 = 9**2 // 9 у квадраті

// остача від ділення
let m4 = 9 % 5; //5
console.log(m1, m2, m3, m4);


// Унарні операції 
let k1 = +m1;
console.log(m1);

// Інкремент ++
let x = 5; 
let result2 = 0;
result2 = x++; //result2=x ,  x = x + 1;
console.log("Інкремент ++")
console.log(result2);
console.log(x);


// Декремент ++
let y = 5; 
y--; // x = x - 1;
console.log("Декремент --")
console.log(y);


// Префіксні Інкремент та Декремент
let x2 = 5;
let result =0;
result = ++x2; // x2 = x2 + 1, result = x2;
console.log("Інкремент ++")
console.log(result);



// ----------------------- Оператори порівняння --------------------
//   < >  >=  <=   ==   ===   !=    !==

console.log("Оператори порівняння")

let a = 0;
let b = "25";

let bool_res = a !== b; //true
console.log(bool_res);



// Оператор розгалуження 
if ( a>18 )  {
	console.log("You can vote")
}

else if(a===0)
{
	console.log("You have wrong age entered")
}

else {
	console.log("You can't vote")
}


// тернарний оператор
//  (умова) ? знач1 : знач2 
let username = prompt("What is your name?")


console.log( username ? `Hello ${username}` : alert("Ви не ввели ім'я") );