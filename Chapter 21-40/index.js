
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

