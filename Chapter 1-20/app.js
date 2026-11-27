


                     //   CHAPTER NO 01

//   QUESTION NO 01
alert("Error! Please enter a valid password");

//   QUESTION NO 02
alert("Welcome to JS land... \n Happy coding");

//   QUESTION NO 03
alert("Welcome to JS land... ");

//   QUESTION NO 04
alert("Happy coding");

//   QUESTION NO 05
alert("Hello... I can run JS through my web browsers console");


            //   CHAPTER NO 02

//   QUESTION NO 01
var Name = "Muhammad Faizan" ;
var quote = "A Software Developer" ;

//   QUESTION NO 02
var message = "Hello World" ;

//   QUESTION NO 03
alert(message);

//   QUESTION NO 04
var age = 15 ;
var dialog = "Certified Mobile Application Development" ;

console.log(Name);
console.log(age);
console.log(dialog);
console.log(Name + "\n" + quote );

//   QUESTION NO 05
alert("PIZZA \nPIZZ \nPIZ \nPI \nP");

//   QUESTION NO 06
var email = "mfmqadri11@gmail.com"
console.log("My email address is " + email)

//   QUESTION NO 07
console.log("Iam trying to learn from a book A smarter way to learn javascript");

//   QUESTION  NO 08
var art = "▬▬▬▬▬▬▬▬▬ ஜ۩۞۩ஜ ▬▬▬▬▬▬▬▬▬" ;
console.log(art);
alert(art);


              //   CHAPTER NO 03

//   QUESTION NO 01
var age = 18 ;
console.log("My age is " + age );

//   QUESTION NO 02
var site_visited = 14 ;
console.log("I have visited this site " + site_visited + " times");

//  QUESTION NO 03
var birth_year = 2009 ;
console.log("My birth year is " + birth_year );

//  QUESTION NO 04 
var visitorName = "Abdul Haseeb"
var product = "laptop"
var site = "Sigma Computers"

console.log(visitorName + " ordered a " + product + " on " + site );



             //   CHAPTER NO 04

console.log("Rules for code JS variables");
console.log("Varible names can only contain alphabets, numbers, $, and _  (For example : $my_1stVariable)");
console.log("Variables are case sensitive");             

var isAdmin = true ;
var isUserLogin = false ;  

console.log(isAdmin) ;


             //   CHAPTER NO 05

//   QUESTION NO 01

var n1 = 3;
var n2 = 5;
var sum = n1 + n2
console.log("The sum of " + n1 + " and " + n2 + " is "+ sum); 

//   QUESTON NO 02

var substraction = n2 - n1;
console.log("The difference of " + n1 + " and " + n2 + " is "+ substraction);


var multiplication = n1 * n2;
console.log("The product of " + n1 + " and " + n2 + " is "+ multiplication);


var division = 3 / 5;
console.log("The dividend of " + n1 + " and " + n2 + " is "+ division);


var modulus = 5%3 ;
console.log("The reminder of " + n1 + " and " + n2 + " is "+ modulus);


//   QUESTION NO 03

var variable 
var initial = 5;
var increasment = initial + 1;
var addition = increasment + 7;
var substraction = addition - 1;
var division = substraction % 3 ; 

console.log("The variable after decleration is " + variable);
console.log("The initial value is " + initial);
console.log("The value after increasement is " + increasment);
console.log("The value after adding 7 is " + addition);
console.log("The value after substract 1 is " + substraction);
console.log("The remainder after dividing by 3 is " + division);

//   QUESTION NO 04

var costOfOneTicket = 600;
var persons = 5;
var totalCost = costOfOneTicket*persons


console.log("Total cost to buy " + persons + " tickets is PKR " + totalCost);

//   QUESTION NO 05

console.log("Table of 4");
console.log("4 x 1 = " + 4*1);
console.log("4 x 2 = " + 4*2);
console.log("4 x 3 = " + 4*3);
console.log("4 x 4 = " + 4*4);
console.log("4 x 5 = " + 4*5);
console.log("4 x 6 = " + 4*6);
console.log("4 x 7 = " + 4*7);
console.log("4 x 8 = " + 4*8);
console.log("4 x 9 = " + 4*9);
console.log("4 x 10 = " + 4*10);

//   QUESTION NO 06

var t_oC = 25;
var t_oF = (t_oC * (9/5)) +32 ;

console.log(t_oC + "oC is " + t_oF + "oF ");

var oF = 79;
var oC = ((oF - 32)*5/9);

console.log(oF + "oF is " + oC + "oC ");



              //   CHAPTER NO 06 - 09

//   QUESTION NO 01

var a = 10;
var a1 = ++a;
var a2 = a++;
var a3 = a--;
var a4 = --a;

console.log("The value of a is " + a );
console.log("The value of ++a is " + a1 );
console.log("The value of a++ is " + a2 );
console.log("The value of a-- is " + a3 );
console.log("The value of --a is " + a4 );

//   QUESTION NO 02

var a = 2;
var b = 1;

var task1 = --a;
var task2 = --a - --b;
var task3 = --a - --b + b++;
var task4 = --a - --b + b++ + b--;

console.log(task1);
console.log(task2);
console.log(task3);
console.log("The result is " + task4);

//   QUESTION NO 03

var spec = prompt( "Assalam-O-Alaikum, Enter Your Name" );

//   QUESTION NO 04

var n = prompt("Enter Your Favorite Number" , "5");

if(prompt){
   console.log(n + " x 1 = " + n*1);
   console.log(n + " x 2 = " + n*2);
   console.log(n + " x 3 = " + n*3);
   console.log(n + " x 4 = " + n*4);
   console.log(n + " x 5 = " + n*5);
   console.log(n + " x 6 = " + n*6);
   console.log(n + " x 7 = " + n*7);
   console.log(n + " x 8 = " + n*8);
   console.log(n + " x 9 = " + n*9);
   console.log(n + " x 10 = "+ n*10);
}


//   QUESTION NO 05

var subject1 = prompt("Enter Your First Subject");
var subject2 = prompt("Enter Your Second Subject");
var subject3 = prompt("...And Third Subject");


var marks1 = prompt("Enter Your First subject Marks");
var marks2 = prompt("Enter Your Second subject Marks");
var marks3 = prompt("Enter Your Third subject Marks");

var eachSubjectMarks = 100;
var Percentage1 = (marks1 / eachSubjectMarks) * 100 ;
var Percentage2 = (marks2 / eachSubjectMarks) * 100 ;
var Percentage3 = (marks3 / eachSubjectMarks) * 100 ;



console.log("Subjects   Total Marks   Obtain Marks   Percentage \n" +
            subject1 + "   " + eachSubjectMarks + "   " + marks1 + "   " + Percentage1 + "%" + "\n" +
            subject2 + "   " + eachSubjectMarks + "   " + marks2 + "   " + Percentage2 + "%" + "\n" +
            subject3 + "   " + eachSubjectMarks + "   " + marks3 + "   " + Percentage3 + "%" + "\n" +
            "         " + eachSubjectMarks*3 + "       " + (marks1 + marks2 + marks3) + "      " + (Percentage1 + Percentage2 + Percentage3)/3 + "%"  

);

              //   CHAPTER NO 09 - 11

//   QUESTION NO 01

var city = prompt("Enter Your City");
var myCity = "Karachi";

if(city == myCity){
  alert("Welcome To The City OF Light");
}else{
   console.log("Welcome");
}

//   QUESTION NO 02

var gender = prompt("Enter Your Gender" , "Male")
var g1 = "Male"
var g2 = "Female"

if(gender == g1){
  console.log("Good Morning Sir")
}else{
   console.log("Good Morning Ma'am")
}


//   QUESTION NO 03

var signal = prompt("Enter Traffic signal light colour" , "Green"); 
var colour1 = "Red";
var colour2 = "Yellow";
var colour3 = "Green";

if(signal == colour1){
   console.log("Must Stop");
}else if(signal == colour2){
   console.log("Ready to Move");
}else {
   console.log("Move Now");
}

//   QUESTION NO 04

var remainingFuel = prompt("Enter Car Remaining Fuel in liters");

if(remainingFuel <= "0.25 ltr"){
   console.log("Refill your car's tank");
}else{
   console.log(remainingFuel);
}

//   QUESTION NO 05

var a = 4

if (++a === 5) {
   alert("given condition for variable a is true");
}

var b = 82;

if (b++ === 83) {
   alert("given condition for variable b is true");
}

var c = 12

if (c++ === 13) {
   alert("condition 1 is true");
} else if (c = 13) {
   alert("condition 2 is true");
} else if (c < 14) {
   alert("condition 3 is true");
} if(c== 14){
alert("condition 4 is true");
}

var materialCost = 20000
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
alert("The cost equals");
}
if (true) {
alert("True");
}
if (false) {
alert("False");
}

if("car" < "cat") {
alert("car is smaller than cat");
}


//   QUETION NO 06

var totalMarks = prompt("Enter total marks");
var marksObtained = prompt("Enter obtained marks"); 
var percentage = (marksObtained / totalMarks) * 100;


console.log("Total Marks : " + totalMarks);
console.log("Marks Obtained : " + marksObtained);    
console.log("Percentage : " + percentage + " %");

if (percentage >= 80){
   console.log("Grade : A-One");
   console.log("Remarks : Excellant");
}else if(percentage >= 70 && percentage < 80){
   console.log("Grade = A");
   console.log("Remarks : Good");
}else if(percentage >= 60 && percentage < 70){
   console.log("Grade = B");
   console.log("Remarks : You Need to Upgrade");
}else{
   console.log("Fail");
   console.log("Remarks : Sorry");
}


//   QUESTION NO 07

var secretNum = 2;
var userNum = prompt("Guess the number \n Hint : from 1 to 10");

if(userNum == secretNum){
   alert("Bravo!! Correct Answer");
}else if(userNum == secretNum+1 || userNum == secretNum-1 ){
   alert("Close enough to actual number");
}else{
   alert("Wrong Answer");
}


//   QUESTION NO 08

var number = prompt("Enter your number");

if(number % 3 == 0 && number >= 3){
   alert("Your number is divisible by 3");
}else{
   alert("Your number is not divisible by 3");
}

//   QUESTION NO 09

var num = prompt("Enter a number");

if(num % 2 == 0){
   console.log("Number is Even");
}else{
   console.log("Number is Odd");
}

//   QUESTION NO 10

var t = prompt("Enter tempreture in oC");

if(t >= 40){
   console.log("It is too hot Outside");
}else if(t >= 30 && t < 40){
   console.log("The today weather is normal");
}else if(t >= 20 && t < 30){
   console.log("The today weather is moderate");
}else if(t >= 10 && t < 20){
   console.log("The today weather is so cool !");
} 


//   QUESTION NO 11

var firstNum = prompt("Enter First Number");
var operation = prompt("Select Operation");
var secondNum = prompt("Enter Second Number");

var result = firstNum + operation + secondNum;
console.log(firstNum + operation + secondNum);


               //   CHAPTER NO  12 - 13

//   QUESTION NO 01

var ch = prompt("Enter a single character (number or letter):");
var ascii = ch.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    console.log("The input is a Number.");
}else if (ascii >= 65 && ascii <= 90) {
    console.log("The input is an Uppercase Letter.");
}else if (ascii >= 97 && ascii <= 122) {
    console.log("The input is a Lowercase Letter.");
}else {
    console.log("The input is a special character or symbol.");
}


//   QUESTION NO 02

var num1 = prompt("Enter Number 1");
var num2 = prompt("Enter Number 2");

if(num1 < num2){
   console.log(num2 + " is greater than " + num1);
}else if(num1 > num2){
   console.log(num1 + " is greater than " + num2);
}else if(num1 == num2){
   console.log("Both inputs are equal");
}else{
   console.log("Givin charactor is not a number");
}


//   QUWSTION NO 03

var userNum = prompt("Enter an integer value");

if(userNum < 0){
   console.log("Givin value is Negative");
}else if(userNum > 0){
   console.log("Givin value is Positive");
}else if(userNum === 0){
   console.log("Your value is Zero");
}else{
   console.log("Givin charactor is not a number");
}


//   QUESTION NO 04 

var userPrompt = prompt("Enter a vowel");

if(
   userPrompt === "A" || 
   userPrompt === "E" || 
   userPrompt === "I" || 
   userPrompt === "O" || 
   userPrompt === "U" || 
   userPrompt === "a" || 
   userPrompt === "e" || 
   userPrompt === "i" || 
   userPrompt === "o" || 
   userPrompt === "u"
){
   alert(true);
}else{
   alert(false);
}


//   QUESTION NO 05

var myPassword = "nahimaloom125";
var userPassword = prompt("Enter a valid password");

if(!userPassword){
   alert("Enter A Valid Password");
}else if(userPassword === myPassword){
   alert("WOW ! Your Password Is Correct");
}else{
   alert("Wrong Password");
}


//  QUESTION NO 06

var greeting;                     
var hour = 19;
if (hour < 18) {
greeting = "Good day";
}else{
greeting = "Good evening";
}


// QUESTION NO 07

var time = prompt("Enter time in 24 hour format");

if(time >= "0000" && time < 1200){
   console.log("Good Morning");
}else if(time >= 1200 && time < 1700){
   console.log("Good Afternoon");
}else if(time >= 1700 && time < 2100){
   console.log("Good Evening");
}else if(time >= 2100 && time <= 2359){
   console.log("Good Night");
}



             //   CHAPTER NO 14 - 16
             
 //   QUESTION NO 01
 
 var studentsName = [];
 
 //   QUESTION NO 02

 var studentsName = new Array();

 //   QUESTION NO 03

 var stringsArray = ["Ahmed" , "Hassan" , "Faizan"];

 //   QUESTION NO 04

 var numbersArray = [11 , 34 , 67 , 9 ];

 //   QUESTION NO 05

 var booleansArray = [true , false , true , true];

 //   QUESTION NO 06
 
 var mixedArray = ["Fahad" , 2009 , 601 , true];

 //   QUESTION NO 07
 
 var qualifications = ["SSC" , "HSC" , "BCS" , "BS" , "BCOM" , "MS" , "M.Phil." , "Ph.D"];
 console.log(qualifications);

 //   QUESTION NO 08

 var names = ["Arshad" , "Shahid" , "Umer"];
 var scores = [320 , 230 , 480];
 var percentage_1 = (scores[0] / 500) * 100;
 var percentage_2 = (scores[1] / 500) * 100;
 var percentage_3 = (scores[2] / 500) * 100;  

 var percentages = [percentage_1 , percentage_2 , percentage_3];

 console.log("Score of " + names[0] + " is " + scores[0] + ". Percentage is " + percentages[0] );
 console.log("Score of " + names[1] + " is " + scores[1] + ". Percentage is " + percentages[1] );
 console.log("Score of " + names[2] + " is " + scores[2] + ". Percentage is " + percentages[2] );


 //   QUESTION NO 09

 var colors = ["red" , "blue" , "green"];
 console.log(colors);

 var userColorStart = prompt("Color at Start" , "orange" , "red");
 var userColorEnd = prompt("Color at End");

 var indexNum = 3;
 var colorName = "grey";

 colors.unshift (userColorStart);
 colors.push (userColorEnd);
 console.log("Updated Array -->" , colors);

 colors.pop
 colors.shift (userColorStart);
 console.log("colors removed --> " , colors);

 colors.splice(indexNum, 0, colorName)
 colors.splice(indexNum + 1, 1)

 console.log("after adding a color with splice --->", colors);


 //   QUESTION NO 10
 
 var scoresOfStudents = [120 , 230 , 320 , 480];
 var orderedScores = scoresOfStudents.sort();

 console.log( "Scores of Students --> " , scoresOfStudents);
 console.log( "Ordered Scores" , orderedScores);


 //   QUESTION NO 11

 var cities = ["KArachi" , "Lahore" , "Islamabad" , "Quetta" , "Hyderabad"];
 var selectedCities = cities.slice(2 , 5);
 console.log(selectedCities);


 //   QUESTION NO 12

 var arr = ["This" , "is" , "my" , "cat"];
 console.log(arr);
 console.log(arr.join(" "));


 //   QUESTION NO 13

 var devices = [];
 
 devices.push("Keyboard");
 devices.push("Mouse");
 devices.push("Printer");
 devices.push("Mouse");

 console.log(devices);

 console.log(devices.shift());
 console.log(devices.shift()); 
 console.log(devices.shift()); 
 console.log(devices.shift());


 //QUESTION NO 15 

  var appliances = [];
 
 appliances.push("Keyboard");
 appliances.push("Mouse");
 appliances.push("Printer");
 appliances.push("CPU");

 console.log(appliances);

 console.log(appliances.pop());
 console.log(appliances.pop()); 
 console.log(appliances.pop()); 
 console.log(appliances.pop());



              //   CHAPTER NO 17 - 20

 //   QUESTION NO 01
 
 var multidiaArray = [["Zubair" , "Kashif"] , ["18" , "20"]];

 //    QUESTION NO 02

 var metrix = [
   [0 , 1 , 2 , 3] ,
   [1 , 0 , 1 , 2] ,
   [2 , 1 , 0 , 1]
 ];

 //   QUESTION NO 03

 for ( var i= 1; i <= 10; i++) {
   console.log(i);
 
 }

 //   QUESTION NO 04

 var tableNum = +prompt("Enter a number for a table" , "1");
 var tableLenght = +prompt("Enter table lenght" , "10");

 for (var j = 1; j <= tableLenght; j++) {
   console.log(tableNum + " x " + j + " = " + (tableNum * j) + "\n");
   
 }

 //   QUESTION NO 05

 var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
  console.log(fruits[i] + "\n");
} 

for (var i = 0; i < fruits.length; i++) {
  console.log("Element at index " + i + " is " + fruits[i] + "\n");
}


//   QUESTION NO 06

//  Counting: 

for (var i = 1; i <= 15; i++) {
  console.log(i);
}


//  Reverse counting:

for (let i = 10; i >= 1; i--) {
  console.log(i);
}


//  Even Numbers: 

for (let i = 0; i <= 20; i+=2) {
  console.log(i);
}


//   Odd Numbers:

for (let i = 1; i <= 19; i+=2){
  console.log(i);
}


//   Series:

for (var i = 2; i <= 20; i+=2){
   console.log(i + "k");
}


//   QUESTION NO 07

var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

var isFound = false;
var itemIndex = -1;


for (var i = 0; i < A.length; i++) {
  if (A[i] == userInput) {
    isFound = true;
    itemIndex = i;
    break; 
  }
}

if (isFound) {
  alert(userInput + " is available at index " + itemIndex + " in our bakery.");
} else {
  alert("We are sorry. " + userInput + " is not available in our bakery.");
}


//   QUESTION NO 08

var A = [24, 53, 78, 91, 12];
var largestNum = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] > largestNum) {
    largestNum = A[i];
  }
}
console.log("The largest number is: " + largestNum);


//   QUESTION NO 09

var A = [24, 53, 78, 91, 12];
var smallestNum = A[0]; 

for (var i = 1; i < A.length; i++) {
  if (A[i] < smallestNum) {
    smallestNum = A[i];
  }
}
console.log("The smallest number is: " + smallestNum);


//    QUESTION NO 10

for (let k = 5; k <= 100; k+=5) {
   console.log(k);
   
}