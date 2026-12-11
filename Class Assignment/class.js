
                             //    CLASS ASSIGNMENTS ( 11 Dec 2026 )

// Question 1 – Variables & Conditions

// Ek variable age banao aur usmein student ki age store karo.
// Agar age 18 ya usse zyada hai to "You are eligible" print karo.
// Otherwise "You are not eligible" print karo.

var age = 18;

if(age >= 18){
    console.log("You are eligible");
}else{
   console.log("You are not eligible"); 
}


// Question 2 – String Methods

// Ek variable mein student ka full name store karo:
// "muhammad hasan ashraf"
// Aapko:
// Name ko uppercase mein convert karna hai.
// Name ke total characters count karne hain.
// Check karna hai ke name mein "hasan" word available hai ya nahi.

var studentName = "Muhammad Faizan Mahboob";

console.log(studentName.toUpperCase());
console.log("Total charactors are: " + studentName.length);

var splitWords = studentName.split(" ");
for(i = 0; i < splitWords.length; i++){
    if(splitWords[i] == "Faizan"){
        console.log("The name '" + splitWords[i] + "' has been found");
    } 
}


// Question 3 – If/Else & Operators

// Ek variable number banao.
// Check karo:
// Number positive hai ya negative.
// Number even hai ya odd.
// Agar number zero hai to "Zero" print karo.


var number = -9;

if(number !== 0){
    if(number > 0){
       console.log("The number is positive");
    }else{
        console.log("The number is negative");
    }
}else{
    console.log("The number is zero");
}


// Question 4 – For Loop

// 1 se 10 tak numbers print karo.
// Lekin:
// Sirf even numbers print hone chahiye.
// Odd numbers skip hone chahiye.


for(i = 0; i <= 10; i+=2){
   console.log(i);
}



// Question 5 – Array & Basic Methods

// Ek array banao:
// ["Ali", "Ahmed", "Sara", "Usman"]
// Tasks:
// Array mein ek new student add karo.
// First student remove karo.
// Array ki total length print karo.
// Complete array print karo.

var arr = ["Ali", "Ahmed", "Sara", "Usman"];
arr.push("Faizan");
arr.shift(0);
console.log("Array ki lenght hai --> " + arr.length);
console.log(arr);




// Question 6 – Functions & Conditions

// Ek function calculateGrade banao jo student ke marks receive kare.
// Conditions:
// 80 ya above → A Grade
// 70–79 → B Grade
// 60–69 → C Grade
// 50–59 → D Grade
// Below 50 → Fail
// Function call karke different marks ke results check karo.


var marks = +prompt("Enter your marks out of 500");
var totalMarks = 500;
var calculation = Math.round((marks / totalMarks)*100); 

function calculateGrade(percentage){
  if(percentage >= 80){
    console.log("A-Grade");
  }else if(percentage >=70 && percentage < 80){
    console.log("B-Grade");
  }else if(percentage >=60 && percentage < 70){
    console.log("C-Grade");
  }else if(percentage >=50 && percentage < 60){
    console.log("D-Grade");
  }else{
    console.log("Fail");
  }
}

calculateGrade(calculation);



// Question 7 – For Loop & Array

// Ek array banao:
// [10, 25, 30, 45, 50, 65, 70]
// For loop use karte hue:
// Sirf 30 se greater numbers print karo.
// Array ke tamam numbers ka sum calculate karo.
// Average calculate karo.

var numArr = [10, 25, 30, 45, 50, 65, 70];

 for(let i = 0; i < numArr.length; i++){
     if(numArr[i] > 30){
        console.log(numArr[i]);
     }
 }

 var addition = numArr[0];
 for(var i = 1; i < numArr.length; i++){
   addition = addition + numArr[i];
 }
 console.log("The sum of an Array is: " + addition);
 console.log("The average of an Array is: " + (addition / numArr.length).toFixed(3));


// Question 8 – String & For Loop

// Ek variable mein string store karo:
// "javascript"
// For loop use karke:
// Har character individually print karo.
// String mein total vowels (a, e, i, o, u) count karo.
// Total vowels print karo.

var string = "javascript";

for(i = 0; i < string.length; i++){
   console.log(string[i]);
}

let count = 0;

for(i = 0; i < string.length; i++){
   if (string[i] == "a" ||
       string[i] == "e" || 
       string[i] == "i" || 
       string[i] == "o" || 
       string[i] == "u") {
    count++;
   }
}

console.log("Total vowels are: " + count);



// Question 9 – Array & Logic Building

// Ek array banao:
// [12, 45, 7, 89, 34, 2, 56]
// Aapko:
// Array ka largest number find karna hai.
// Array ka smallest number find karna hai.
// Dono values console mein print karni hain.


var numbersArray = [12, 45, 7, 89, 34, 2, 56];

var largestValue = numbersArray[0];
for (var i = 1; i < numbersArray.length; i++) {
    if(numbersArray[i] > largestValue){
        largestValue = numbersArray[i];
    }    
}
console.log("The largest value in the array is: " + largestValue);


var smallestValue = numbersArray[0];
for (var i = 1; i < numbersArray.length; i++) {
    if(numbersArray[i] < smallestValue){
        smallestValue = numbersArray[i];
    }    
}
console.log("The smallest value is: " + smallestValue);


