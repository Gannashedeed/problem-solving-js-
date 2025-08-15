// ////////////////////////////////////////////<....1.....> ////////////////////////////////////////////
////  Q1)Write a program that allow to user enter number then print it 
//// Example 
//// Input: 5 
//// Output: 5
// ///////////////////////////////////////////////<....1.....>//////////////////////////////////////////////
// var num = + window.prompt('Enter a number ');
// console.log (num);
// alert(num);








// ///////////////////////////////////////////// <...... 2 ......>  ///////////////////////////////////////////
// // Q2)Write a program that take number from user then print yes if that number can divide by 3 
// // and 4 otherwise print no 
// // Example1 
// // Input: 12 Output Yes 
// // Example 2 
// // Input: 9 Output No
// ///////////////////////////////////////////// <...... 2 ......>  ///////////////////////////////////////////
// var num=+window.prompt('enter a number');
// if(num % 3 ==0 && num  % 4 == 0){
//     console.log('yes');
//     alert('yes');
// }
// else{
//     console.log('No');
//     alert('No');
// }









// ////////////////////////////////////// < ....3 ... > ///////////////////////////////////////////////////////
////Q3)3- Write a program that allows the user to insert 2 integers then print the max 
////Example1 
////Input: 3 5 
////Output: 5 
////Example 2 
////Input: 10 7 
////Output: 10 
// ////////////////////////////////////// < ....3 ... > ///////////////////////////////////////////////////////
// var num1=+window.prompt('Enter the first number');
// var num2 =+window.prompt('Enter the second number ');
// if(num1 > num2 && num1 != num2 ){
// console.log(num1);
// alert(num1);
// }
// else{
//     console.log(num2);
//     alert(num2);
// }











// ///////////////////////////////////  <......4......> //////////////////////////////////////////////////////
////Write a program that allows the user to insert an integer then print negative if it is 
////negative number otherwise print positive. 
////Example 1 
////Input: -5 
////Output negative 
////Example2 
////Input: 10  
////Output positive
// ///////////////////////////////////  <......4......> //////////////////////////////////////////////////////
// var num=+window.prompt('Enter integer number ');
// if ( num <0){
//     console.log('Negative');
//     alert('Negative'); 
// }
// else{
//     console.log('positive');
//     alert('positive ');

// }











// ///////////////////////////////////// <....................5.............>   //////////////////////////
////5- Write a program that take 3 integers from user then print the max element 
////and the min element. 
////Example 1 
 ////  Input:7,8,5 
////Output: 
////max element = 8  
////min element = 5
// ///////////////////////////////////// <....................5.............>   //////////////////////////
// var num1 = +window.prompt('Enter the first number ');
// var num2 = +window.prompt('enter the second number');
// var num3 = +window .prompt('Enter the third number');
// if(num1 > num2 && num1 > num3){
//     console.log(num1);
//     alert(num1);
// }
// else if (num2 > num1 && num2 >num3 ){
//     console.log(num2);
//     alert(num2 );
// } 
// else {
//     console.log(num3);
//     alert(num3);
// }















// ////////////////////////////// <..............6.........> ///////////////////////////////////
////6- Write a program that allows the user to insert integer number then 
 /////check If a number is oven or odd 
////7- Example 1 
////Input: 8  
////Output: even 
 ////Example 2 
////Input: 7 
//// Output: odd
// ////////////////////////////// <..............6.........> ///////////////////////////////////
// var num=+window.prompt('insert an integer number ');
// if(num % 2==0){
//     console.log('Even');
//     alert('Even')
// }
// else{
//     console.log('ood');
//     alert.log('ood')
// }












// //////////////////////////// <................7.............>//////////////////////////////////////
////8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) 
////then print vowel otherwise print consonant 
////Example1 
////Input: O 
 Output: vowel  
////Example 2 
////Input: b 
////Output: 
//// Consonant
// //////////////////////////// <................7.............>//////////////////////////////////////
// var char= + window.prompt('Enter a character:');
//     if( char === 'a' || 'A' ||
//         char === 'e' || 'E' ||
//         char === 'i' || 'I' ||
//         char === 'o' || 'O' ||
//         char ==  'u' || "U" 
//     ){
//         console.log('vowel');
//         alert('vowel');
//     }
//     else{
//         console.log('consonant');
//         alert('consonant');
//     }
   









///////////////////////////////// <..............8................> /////////////////////////////////////
 
/////9- Write a program that allows user to insert integer then print all numbers between 1 to 
////that’s number 
////Example Input 5 
////Output 1, 2, 3, 4, 5
///////////////////////////////// <..............8................> /////////////////////////////////////
// var num = + window.prompt('enter an integer');
// var result= "" ;
// for(var i=1 ; i<=num ; i++){
//     result= result + i +" ";
// }
// console.log(result);
   












// ////////////////////////////////////// < ...........9........>////////////////////////////////////////// 
////10- Write a program that allows user to insert integer then print a multiplication table up to 12. 
/////Example 
////Input: 5 
////Outputs: 
////5 10 15 20 25 30 35 40 45 50 55 60
// ////////////////////////////////////// < ...........9........>////////////////////////////////////////// 
//   var num = +window.prompt('Enter an integer number ');
// var result = "";

// for (var i = 1; i <= 12; i++) {
//     result = result + (num * i) + " ";
// }

// console.log(result);














// /////////////////////////////////////////// <.................10................>/////////////////////////////
////11- Write a program that allows to user to insert number then print all even numbers 
////between 1 to this number 
////Example: 
////Input: 15 
 
////Output: 2 4 6 8 10 12 14 
// /////////////////////////////////////////// <.................10................>/////////////////////////////
// var num = +window.prompt("Enter a number");

// var result = "";
// for (var i = 1; i <= num; i++) {
//     if (i % 2 === 0) { 
//         result = result + i + " ";
//     }
// }
// console.log(result);














// //////////////////////////////////////// <....................11.................>///////////////////////////////////
////12- Write a program that take two integers then print the power 
////Example: 
////Input: 4 3 
////Output:  64 
////Hint how to calculate 4^3 = 4 * 4 * 4 =64
// //////////////////////////////////////// <....................11.................>///////////////////////////////////
// var base = +window.prompt("Enter the base number");
// var exponent = +window.prompt("Enter the exponent number");

// var result = 1;

// for (var i = 1; i <= exponent; i++) {
//     result = result * base;
// }

// console.log(result);















// ////////////////////////////////// <................. 12 .........................> ///////////////////////////////////
////rite a program to enter marks of five subjects and calculate total, average and 
////percentage. 
    ////     Example 
////Input: - Enter Marks of five subjects: 
 
////95 
////76 
////58 
/////90 
////89 
 
////Output:-.Total marks = 435 
    ////             Average Marks =87 
   ////Percentage =87
// ////////////////////////////////// <................. 12 .........................> ///////////////////////////////////
// var num1 = +window.prompt("Enter the first number :");
// var num2 = +window.prompt("Enter the second number : ");
// var num3 = +window.prompt("Enter the third number : " );
// var num4= +window.prompt("Enter the 4th number : ");
// var num5 = +window.prompt("Enter the 5th number : ");
// var total = num1 + num2 + num3 + num4 + num5 ;              // ------> sum of var (num1 , num2 ,......5)
// var average = total / 5                 //  -------->  average = sum of number / num of var ( num1 , num2 , num3 ,....5)
// var percentage = ( total / 500 ) * 100 ; 
// console.log("Total marks = " +total);
// console.log("Total Average = " +average);
// console.log("Total percentage = " +percentage);















// ////////////////////////////////// <.....................13........................> /////////////////////////
////13-Write a program to input month number and print number of days in that 
////month. 
////Example: 
////Input: - Month Number: 1 
    ////   Output:-.  Days in Month: 31
// ////////////////////////////////// <.....................13........................> /////////////////////////
// var Month = +window.prompt("Enter the Month number : ");
// var Month = +window.prompt("Enter the Month number : ");
// if ( Month === 1 || Month === 3 || Month === 5 || Month === 7 || Month === 8 || Month === 10 || Month === 12  ){
//     console.log(" Days in Month: 31 ");
// }
// else if( Month === 4 || Month === 9 || Month === 11 ){
//     console.log("Days in Month: 30");
// }
// else if ( Month === 2 ){
//  console.log("Days in Month: 29");   
// }
// else{
//     console.log("Invalid month number");
// }















// /////////////////////////////////////// <...................... 14...................> ///////////////////////////////////
////14- Write a program to input marks of five subjects 
////Physics, Chemistry, Biology, Mathematics and Computer 
  ////, Find percentage and grade  
 
////Percentage >= 90%: Grad A 
////Percentage >= 80%: Grad B 
////Percentage >= 70%: Grad C 
////Percentage >= 60%: Grad D 
////Percentage >= 40%: Grad E 
////Percentage < 40%: Grad F
/////////////////////////////////////// <...................... 14...................> ///////////////////////////////////
// var physics = +window.prompt("Enter marks for Physics:");
// var Chemistry = +window.prompt("Enter marks for Chemistry:");
// var Biology = +window.prompt("Enter marks for Biology:");
// var math = +window.prompt("Enter marks for math:");
// var computer = +window.prompt("Enter marks for computer:");
// var total = physics + Chemistry + Biology + math +  computer ;
// var percentage = ( total / 500) * 100;   
// var grade;
// if (percentage >= 90 ){
//     grade="A";
// }
// else if (percentage >= 80 ){
//     grade="B";
// }
// else if (percentage >=70 ){
//     grade="C";
// }

// else if(percentage >= 60){
//     grade ="D";
// }
// else if (percentage >= 40){
//     grade ="E";
// }
// else {
//     grade="f";
// }
// console.log("percentage=" +percentage + "%");
// console.log("grade ="+grade);
















///////////////////////// <................ switch case...................>//////////////////////////



// //////////////////////////////// <....................15....................>////////////////////////
////15- Write a program to print total number of days in month 
// //////////////////////////////// <....................15....................>////////////////////////
// var month= +window.prompt("Enter number of month : ");
// switch(month){
//     case 1 :
//     case 3 :
//     case 5 :
//     case 7 :
//     case 8 :
//     case 10 :
//     case 12 :
//         console.log("Days in month : 31 days ");
//         break;
         
//     case 4 :
//     case 6 :
//     case 9 :
//     case 11:
//         console.log("Days in month : 30 days");
//         break;
    
//     case 2 :
//         console.log("Days in month : 29 or 28 days");
    

//     default :
//     console.log("Invalid month number");
//     break;
// }











// //////////////////////////////////////////<.........16........>/////////////////////////////////////
////16- Write a program to check whether an alphabet is vowel or consonant
// //////////////////////////////////////////<.........16........>/////////////////////////////////////
// var char = window.prompt('Enter a character:');

// switch (char) {
//     case "a":
//     case "A":
//     case "o":
//     case "O":
//     case "i":
//     case "I":
//     case "e":
//     case "E":
//     case "u":
//     case "U":
//         console.log("Vowel");
//         break;
//     default:
//         console.log("Consonant");
//         break;
// }










// ////////////////////////////// <................17.........>//////////////////////////////
////17- Write a program to find maximum between two numbers  
// ////////////////////////////// <................17.........>//////////////////////////////
// var num1= +window.prompt("Enter the first number");
// var num1= +window.prompt("Enter the first number");
// var num2= +window.prompt("Enter the second number ");
// switch(true){
//     case (num1>num2):
//         console.log("maximum num is :" +num1);
//         break;


//     case (num2>num1):
//         console.log("maximum number is:" +num2)
//         break;

//     default:
//         console.log("Both numbers are equal");
// }














/////////////////////////////////<.........18.......>////////////////////////////////////////////
////18- Write a program to check whether a number is even or odd  
/////////////////////////////////<.........18.......>////////////////////////////////////////////
// //Q18
// var x = +window.prompt("Enter number:");
// switch (true) {
//   case x % 2 == 0:
//     console.log("Even");
//     break;
//   default:
//     console.log("Odd");
//     break;
// }














// //////////////////////////////////<...........19......>//////////////////////////////////////
////19- Write a program to check whether a number is positive or negative or zero 
// //////////////////////////////////<...........19......>//////////////////////////////////////
// //Q19
// var x = +window.prompt("Enter number:");
// switch (true) {
//   case x > 0:
//     console.log("Positive");
//     break;
//   case x < 0:
//     console.log("Negative");
//     break;
//   default:
//     console.log("Number = 0");
//     break;
// }













// ////////////////////////////////<.......20..........>////////////////////////////////
////20- Write a program to create Simple Calculator 
 ////////////////////////////////<.......20..........>////////////////////////////////
// //Q20
// var x = +window.prompt("Enter number1:");
// var y = +window.prompt("Enter number2:");
// var opretor = window.prompt("Enter Opretor:");
// switch (opretor) {
//   case "+":
//     console.log(x + y);
//     break;
//   case "-":
//     console.log(x - y);
//     break;
//   case "*":
//     console.log(x * y);
//     break;
//   case "/":
//     console.log(x / y);
//     break;
//   default:
//     console.log("Invalid");
//     break;
// }


