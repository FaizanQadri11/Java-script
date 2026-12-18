
                               //    CHAPTER NO 21 - 25

//   QUESTION NO 01

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello, " + fullName + "!");


//   QUESTION NO 02

var favoritePhone = prompt("Enter your favorite phone model:");
var phoneLength = favoritePhone.length;
alert("Your favorite phone model is " + favoritePhone + " and its length is " + phoneLength);


//   QUESTION NO 03

var word = "Pakistani";
var index = word.indexOf("n");
alert("The index of 'n' in '" + word + "' is: " + index);


//   QUESTION NO 04

var word = "Hello World";
var lastIndex = word.lastIndexOf("l");
alert("The last index of 'l' in '" + word + "' is: " + lastIndex);


//   QUESTION NO 05

var word = "Pakistani";
var charAtIndex = word.charAt(3);
alert("The character at index 3 in '" + word + "' is: " + charAtIndex);


//   QUESTION NO 06

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName.concat(" ", lastName);
alert("Hello, " + fullName + "!");


//   QUESTION NO 07

var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
alert("City: " + city + "\nAfter replacement: " + newCity);


//   QUESTION NO 08

var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");
alert("Original message: " + message + "\nAfter replacement: " + newMessage);


//   QUESTION NO 09

var stringNumber = "472";
var number = Number(stringNumber);
alert("Value: " + stringNumber + "\nType: " + typeof stringNumber + "\n\nValue: " + number + "\nType: " + typeof number);


//   QUESTION NO 10

var userInput = prompt("Enter a string:");
var upperCaseInput = userInput.toUpperCase();
alert("User input: " + userInput + "\nUpper case: " + upperCaseInput);


//   QUESTION NO 11

var userInput = prompt("Enter a string:");
var titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
alert("User input: " + userInput + "\nTitle case: " + titleCaseInput);


//   QUESTION NO 12

var num = 35.36;
var numString = num.toString().replace(".", "");
alert("Number: " + num + "\nResult: " + numString);


//   QUESTION NO 13

var username = prompt("Enter a username:");
var invalidChars = ["@", ".", ",", "!"];
var isValid = true;

for (var i = 0; i < invalidChars.length; i++) {
  if (username.includes(invalidChars[i])) {
    isValid = false;
    break;
  }
}
if (!isValid) {
  alert("Please enter a valid username without special characters (@, ., ,, !).");
}


//   QUESTION NO 14

var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
var found = false;

for (var i = 0; i < A.length; i++) {
  if (userInput === A[i]) {
    found = true;
    break;
  }
}

if (found) {
  alert("Yes, " + userInput + " is available at ABC Bakery.");
} else {
  alert("Sorry, " + userInput + " is not available at ABC Bakery.");
}


//   QUESTION NO 15

let password = prompt("Enter your password:");
let isCorrect = false;

if (!isCorrect) {
  let hasAlphabet = false;
  let hasNumber = false;
  let startsWithNumber = false;


  if (password !== null && password.length >= 6) {

    let firstCharCode = password.charCodeAt(0);
    if (firstCharCode >= 48 && firstCharCode <= 57) {
      startsWithNumber = true;
    }


    for (let i = 0; i < password.length; i++) {
      let charCode = password.charCodeAt(i);


      if ((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122)) {
        hasAlphabet = true;
      }


      if (charCode >= 48 && charCode <= 57) {
        hasNumber = true;
      }
    }
  }


  if (hasAlphabet && hasNumber && !startsWithNumber) {
    isCorrect = true;
    alert("Valid password accepted!");
  } else {
    password = prompt(
      "Invalid password! Please enter a valid password:\n" +
      "- Must contain both alphabets and numbers\n" +
      "- Must not start with a number\n" +
      "- Must be at least 6 characters long"
    );
  }
}


//   QUESTION NO 16

var university = "University of Karachi";
var universityArray = university.split("");
var output = "";

for (var i = 0; i < universityArray.length; i++) {
  output += universityArray[i] + "\n";
}
console.log("University Name:\n" + output);


//   QUESTION NO 17

var userInput = prompt("Enter a string:");
var lastChar = userInput.charAt(userInput.length - 1);
console.log("User input: " + userInput + "\nLast character: " + lastChar);


//   QUESTION NO 18

var text = "The quick brown fox jumps over the lazy dog";
var lowerText = text.toLowerCase();
var words = lowerText.split(" ");
var count = 0;

for (var i = 0; i < words.length; i++) {
  if (words[i] == "the") {
    count++;
  }
}

console.log("Text: " + text + "\nThe word 'the' appears " + count + " times.");




                            //    CHAPTER NO 26 - 30

//   QUESTION NO 01

let userNumInt = prompt("Enter a integer value", "3.45214");

var num = Number(userNumInt);
var roundOffValue = Math.round(userNumInt);
var floorValue = Math.floor(userNumInt);
var ceilValue = Math.ceil(userNumInt);

console.log("Number : " + num +
  "\nround off value : " + roundOffValue +
  "\nFloor : " + floorValue +
  "\nceil : " + ceilValue);


//   QUESTION NO 02

let userNumNegFloatValue = prompt("Enter a negative float value", "-2.673");

var num = Number(userNumNegFloatValue);
var roundOffValue = Math.round(userNumNegFloatValue);
var floorValue = Math.floor(userNumNegFloatValue);
var ceilValue = Math.ceil(userNumNegFloatValue);

console.log("Number : " + num +
  "\nround off value : " + roundOffValue +
  "\nFloor : " + floorValue +
  "\nceil : " + ceilValue);


//    QUESTION NO 03

var userNum = +prompt("Enter a number for absolute value", "-4");
var userNumAbsValue = Math.abs(userNum);
console.log("The absolute value of " + userNum + " is " + userNumAbsValue);


//   QUESTION NO 04

var diceRandomValue = Math.floor(Math.random() * 6);
console.log("Random Dice Value --> " + diceRandomValue);


//   QUESTION NO 05

var cointoss = Math.floor(Math.random() * 2) + 1;

if (cointoss == 2) {
  console.log(cointoss + "\nRandom Toss : Head");
} else {
  console.log(cointoss + "\nRandom Toss : Tail");
}


//   QUESTION NO 06

var randomValue = Math.floor(Math.random() * 100);
console.log("The random value between 1 and 100 : " + randomValue);


//   QUESTION NO 07

var userWeight = prompt("Enter your weight in kilograms", "50.6 Kgs");
var userWeightInDecimal = parseFloat(userWeight);
console.log("Your weight in kilograms is " + userWeightInDecimal);


//   QUESTION NO 08

let randomSecretNum = Math.round(Math.random() * 10);
let userGuess = +prompt("Guess the number between 1 and 10");

if (userGuess === randomSecretNum) {
  alert("Wow !! You have guessed the correct Number");
} else {
  alert("Try Again ! The Secret Number was '" + randomSecretNum + "'.");
}



                               //  CHAPTER NO 31 - 34

//   QUESTION NO 01

var currentDate = new Date();
console.log("Current Date and Time: " + currentDate);


//   QUESTION NO 02

var currentDate = new Date();
var currentMonth = currentDate.getMonth();
let monthNamesArr = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
currentMonth = monthNamesArr[currentMonth];
console.log("Current Month: " + currentMonth);


//   QUESTION NO 03

var currentDate = new Date();
var currentDay = currentDate.getDay();
let dayNamesArr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
currentDay = dayNamesArr[currentDay];
console.log("Today is " + currentDay);


//   QUESTION NO 04

var currentDate = new Date();
var currentDay = currentDate.getDay();
let daysArr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
currentDay = daysArr[currentDay];

if (currentDay === "Fri") {
  console.log("Today is the blessed day")
} else {
  console.log("It's " + currentDay);
}


//   QUESTION NO 05

var currentDate = new Date();
var dayOfMonth = currentDate.getDate();

if (dayOfMonth < 16) {
  console.log("First fifteen days of the month");
} else {
  console.log("Last days of the month");
}


//   QUESTION NO 06

var currentDate = new Date();
var milliSec_since1Jan1970 = currentDate.getTime();
var minutes = milliSec_since1Jan1970 / 60000;

console.log("currentDate: " + currentDate +
  "\nElapsed milliseconds since January 1, 1970: " + milliSec_since1Jan1970 +
  "\nElapsed minutes since January 1, 1970: " + minutes);


//   QUESTION NO 07

var currentDate = new Date();
var getHour = currentDate.getHours();

if (getHour < 12) {
  console.log("it's A.M");
} else {
  console.log("it's P.M");
}



//    QUESTION NO 08

var laterDate = new Date("Dec 31 2020");
console.log(laterDate);



//   QUESTION NO 09

var dateObjRamadan2015 = new Date("June 18 2015");
var currentDate = new Date();
var difference = currentDate - dateObjRamadan2015;
var daysPassed = Math.floor(difference / (1000 * 60 * 60 * 24));

console.log(daysPassed + " days have passed since 1st Ramadan 2015");



//    QUESTION NO 10

var jan2015 = new Date("Jan 1, 2015  00:00:00");
var currentDate = new Date("Dec 05, 2015 22:50:16");
var difference = currentDate.getTime() - jan2015.getTime()
var secPassed = Math.floor(difference / 1000);

console.log("On reference date: " + currentDate + ",\n" +
  secPassed + " seconds passed since 1st Jan 2015");



                            //    CHAPTER NO 35 - 38

//   QUESTION NO 01

function dateAndTime() {
  console.log(new Date());
}

dateAndTime();


//    QUESTION NO 02

var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");

function greeting() {
  var fullName = firstName + " " + lastName;

  console.log("Assalam-o-Alaikum," + fullName + " ! \nWelcome to our website");
}

greeting();


//    QUESTION NO 03

var n1 = +prompt("Num 1");
var n2 = +prompt("Num 2");

function addition() {
  var sum = n1 + n2;
  console.log("the sum is: " + sum);
}

addition();


//   QUESSTION NO 04

function calculator(num1, num2, operation) {
  if (operation == "+") {
    console.log("Operation: " + (num1 + num2));
  } else if (operation == "-") {
    console.log("Operation: " + (num1 - num2));
  } else if (operation == "/") {
    console.log("Operation: " + (num1 / num2));
  } else if (operation == "*") {
    console.log("Operation: " + (num1 * num2));
  } else {
    alert("Enter a correct operation");
  }
}

var operation = prompt("num1 is 12 , num2 is 10\nEnter your desired operation \n i.e + , - , / , *");
calculator(12, 10, operation);



//   QUESTION NO 05

function square(number) {
  console.log("The square of " + number + " is --> " + number * number);
}

square(4);



//   QUESTION NO 06

function factorial(factorialNum) {
  let backwardNums = [];

  for (let numb = factorialNum; numb >= 1; numb--) {
    backwardNums.push(numb);
  }

  let factorial = backwardNums[0] * backwardNums[1] * backwardNums[2] * backwardNums[3] * backwardNums[4] * backwardNums[5] * backwardNums[6];
  console.log("The factorial of 7 is " + factorial);
}

factorial(7);



//    QUESTION NO 07

function counting(start , end) {

 if (start == end){
    alert("Both numbers are same");
 }

 for(let i = start; i <= end; i++){
  console.log(i);
 }
  
}

var n1 = +prompt("start Num" , "3");
var n2 = +prompt("End Num" , "9");
counting(n1 , n2);



//   QUESTION NO 08

function calculateHypotenuse (base , perpendicular){    
  
  var sqr = (base*base) + (perpendicular*perpendicular);
  var hypotenuse = Math.sqrt(sqr);
  console.log("The hypotenuse is calculated as " + hypotenuse);
}

calculateHypotenuse(6 , 8);



//   QUESTION NO 09

function area(height , width) {
    
   let area = height * width
   console.log("The area is calculated as " + area);

}

area(30 , 45);

var height = 19;
var width = 28;

area(height , width);


//   QUESTION NO 10

function checkPalindrome(str) {
  
  let cleanedStr = str.toLowerCase();
  let reversedStr = cleanedStr.split('').reverse().join('');
    return cleanedStr == reversedStr; 
}

console.log(checkPalindrome("madam"));               
console.log(checkPalindrome("Hello"));          



//   QUESTION NO 11 

function sentenceCase(text){
    let words = text.split(" ");
  
    for (let i = 0; i < words.length; i++) {
      words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  } 
       return words.join(" "); 
}

let sentence = "the quick brown fox jumps over the lazy dog";
console.log(sentenceCase(text));



//    QUESTION NO 12

function longWord(text) {
  let textSplit = text.split(" ");
  let longestWord = textSplit[0];
  for(i = 0; i < textSplit.length ; i++){
    if(textSplit[i].length > longestWord.length){
      longestWord = textSplit[i];
    
    }
  }
  console.log("The longest word is " + longestWord); 
}

longWord("Web development tutorial");



//   QUESTION NO 13

function occurances(str , letter){
   let count = 0;

   for(let i = 0; i < str.length; i++){
      if (str[i] === letter) {
        count++;
      }
   }
   
   console.log(count);
}

occurances('JSResourceS.com', 'o');



//   QUESTION NO 14

function calCircumference(radius) {
  let calc = 2 * 3.142 * radius;
  console.log("The circumference is " + calc.toFixed(2));
}

calCircumference(13);
  

function calcArea(radius) {
  let calc = 3.142 * (radius * radius);
  console.log("The area is " + Math.round(calc));
}

calcArea(13);


                          //    CHAPTER 38 - 40

//    QUESTION NO 01

function power(a , b) {
  
  let result = 1;

  if (b < 0) {
    a = 1 / a;
    b = Math.abs(b);
  }

  for (let i = 1; i <= b; i++) {
     result *= a;
   } 
   
   console.log("The result is " + result);
 }

power(2 , 3);
power(2 , -2);



//    QUESTION NO 02

function leapYear(userYear) {
  if(userYear % 400 == 0 || (userYear % 4 == 0 && userYear % 100 != 0)) {
      console.log(userYear + " is a leap year");
  }else{
    console.log(userYear + " is not a leap year");
  }
  
}

let year = prompt("Enter a year" , "2020"); 
leapYear(year);



//   QUESTION NO 03

function AreaOfTriangle(a, b, c) {
  
  function calc_s(a, b, c) {
   return (a + b + c)/2 ;
  
}
  
  let s = calc_s(a, b, c);  
  let area = Math.round(Math.sqrt(s*(s-a)*(s-b)*(s-c)));

  console.log("The area of triangle is " + area);  
}

AreaOfTriangle(6, 8, 11);



//   QUESTION NO 04

function marks() {
  var sub1 = 76;
  var sub2 = 48;
  var sub3 = 80;
  var totalMarks = 300;

  console.log("The Average of marks is " + average(sub1, sub2, sub3));
  console.log("The overall percentage is " + percentage(sub1, sub2, sub3, totalMarks) + " %");
 
  }   

  function average(m1, m2, m3) {
  var calcAvg = m1 + m2 + m3;
  return calcAvg / 3;  
  }

  function percentage(m1, m2, m3, totalMarks) {
  var calcperc =  m1 + m2 + m3;
  return (calcperc / totalMarks)*100;
  }


marks();



//    QUESTION NO 05

function custom_indexOf(myText, letter) {
  for (let i = 0; i < myText.length; i++) {
    if(myText[i] == letter) {
     return i;      
    }
  }
}

console.log("The index is: ", custom_indexOf("Muhammad Faizan Mehboob", "h"));


