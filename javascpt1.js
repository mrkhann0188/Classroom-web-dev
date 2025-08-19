 a =3 
 b =4
 console.log(a-b);
 console.log("Before my if statement");
 age = 17;
 if(age > 18){
     console.log("adult");
 }
 else if(age < 18){
    console.log("Not an adult");
}
 age = prompt("Enter your age:");
if(age >=18){
    console.log("You can vote");
}
else if(age <18){
    console.log("No you cannot vote");
}
let size = "M";

if(size ==="XL"){
    console.log("Price is Rs.250");
}
else if(size === 'L'){
    console.log("Price is Rs.200");
}
else if(size === 'M'){
    console.log("Price is Rs.100");
}
else{
    console.log("Price is Rs.50");
}

 str = prompt("Enter your string");
if(str[0]==='A' && str.length>3){
    console.log("Good String");
}
else{
    console.log("Not a good string");
}
num = parseInt(prompt("Enter your number:"));
switch(num){
    case 1:
        console.log("This is first number");
        break;
    case 2:
        console.log("This is second number");
        break;
    case 3:
        console.log("This the third number");
        break;

    default:
        console.log("This is not a valid number");
        break;
}
let day = parseInt(prompt("Enter your day number"));
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tueday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Not an valid number");
}
frn = prompt("Enter your first name:");
let scn = prompt("Enter your second name:");
// console.log("Welcome",frn, "",scn);
 name = "Welcome" +" "+ frn +" "+ scn;
alert(name)
 num = prompt("Enter your num:");
if(num %10 === 0 ){
console.log("good");
}
else{
console.log("Bad");
}
let frn = prompt("Enter your name:");
let age = prompt("Enter your age:");
let out = frn +" "+"is"+" "+age+" "+"years old";
alert(out); 
let name = "     Ayaan khan";
name.trim();
name.trim().touppercase();
let str = "Mohammed Ayaan";
console.log(str.slice(-2));
console.log(str.slice(2,9));
console.log(str.slice(9));
// console.log(str);    

let amg = "Mohammed Ayaan";
let newn = amg.replace("Ay","an");
console.log(newn);
console.log(amg.repeat(3));
let msg = "help!";
console.log(msg.trim().toUpperCase());

let na = "AYAAN KHAN   ";
console.log(na.trim().toLowerCase());
console.log(na.slice(4,7));
console.log(na.indexOf("AN"));
console.log(na.replace("AN","AR"));
console.log(na.slice(3));

let cars = ["a","b","c","d"];
console.log(cars[0]);
cars.push("f");
cars.shift();

cars.unshift("z");
cars.pop
cars.pop();
let start = ['jan','jul','mar','aug'];
console.log(start.concat(cars));
console.log(cars);

for(i=1;i<=15;i=i+2){
    console.log(i);
}
for(i=2;i<=15;i=i+2){
    console.log(i);
}
for(i=2;i<=20;i=i+2){
    console.log(i);
}for(i=5;i<=50;i=i+5){
    console.log(i);
}for(i=10;i<=100;i=i+10){
    console.log(i);
}
n = prompt("Enter the n of the table");
n = parseInt(n);
for(let i=n;i<=n*10;i=i+n){
    console.log(i);
}
for(i=0;i<=3;i++){
    console.log("outer loop");
    for(j=0;j<=3;j++){
        console.log(j);

    }
}
const fav = "singham";
let guess = prompt("Enter your guess");
while((fav !== guess)&&(guess !=="quit")){
    guess =prompt("Wrong guess try again!");
}
if(guess === fav ){
    console.log("Your right!");
}
else{
    console.log("you quit");
}
let group =["Ayaan","anas","adil","amaan","afaan","abc"];
for(let i =1;i<group.length;i+=2){
    console.log(i,group[i]);
}
for(let i =2;i<=3;i++){
    console.log(`outer loop${i}`);
    for(j=1;j<=3;j++){
        console.log(j);
    }
}
let i =5;
while(i>=1){
    console.log(i);
    i--;
}
let names =[["Ayaan","anas","adil"],["maan","afaan","abc"]];
for(let i =0 ; i<names.length;i++){
    console.log(`list #${i}`);
for(j=0;j<names[i].length;j++){
    console.log(names[i][j]);
}
}
let fruits =["apple","mango","orange","pineapple"];
for(fruit of fruits){
    console.log(fruit);
}
let fru =[["apple","mango"],["orange","pineapple","papaya"]];
for(list of fru){
    for(nam of list){
    console.log(nam);
}}
let todo =[];
let req = prompt("Please enter your request");
while(true){
    if(req == "quit"){
        console.log("quitting app");
        break;
    }
    if(req == "list"){
        console.log("__________________________")
        for(i=0;i<=todo.length;i++){
            console.log(i,todo[i]);
        }        console.log("__________________________")
        
    }
        else if(req == "add"){
            let task = prompt("Please enter your task to add");
            todo.push(task);
            console.log("task added");
        }
        else if(req == "delete"){
            let idx = prompt("please enter your task index");
            todo.splice(idx,1);
            console.log("Task deleted")
        }
        else{
            console.log("Wring request");
            
        }

    req = prompt("pls Enter your request");
}
let arr= [1,2,3,4,5];
let num =2;
for(let i =0 ; i<arr.length;i++)
    if(arr[i]==num){
        arr.splice(i,1);
}
console.log(arr);
let numb = 287152;
let count =0 ;
let copy = numb;
while(copy >0){
    count++;
    copy = Math.floor(copy/10);
}
console.log(count);


let numm =123456789;
let sum =0 ;
copy = numm;
while(copy>0){
    let digit = copy %10;
    sum+=digit;
    copy = Math.floor(copy/10);

}
console.log(sum);

let n = prompt("Enter the number you want to get the factorial:");
let fact =1;
for(let i =1 ;i<=n;i++){
    fact *= i ; 
}
console.log(`factorial of ${n} is ${fact}`);

// OBJECT LIETERALS
let hyderabad ={
    latitude: "22.7041N",
    longitude :"77.1025E"

};
let student ={
    11 : "Ayaan khan",
    age : 19,
    marks : 9.1,
    city : hyderabad
};
let max = prompt("Enter the maximum number!");
    console.log(max);
let random = Math.floor(Math.random() * max )+1 ;
guess = prompt("Enter your guess");
while(true){
    if(guess == "quit"){
        console.log("You quit the game");
        break;
    }
    if(guess  == random ){
        console.log("Your guess is correct ,random number is ",random);
        break;
    }
    else if(guess < random ){
        guess = prompt("Your guess is too small  please try again");
    }
    else if(guess > random ){
        guess = prompt("your guess is to big try again ")
    }

}
let greet = "hello";
function changeGreet(){
    let greet = "aslkm";
    console.log(greet);
    function innerGreet(){
        console.log(greet);
    }
    innerGreet();
}
console.log(greet);
changeGreet();

function multipleGreet(func , count){
    for(i=1;i<=count; i++){
        func();
    }
}
let namo = function(){
    console.log("Hellooo");
}
namo();
multipleGreet(namo,4);





