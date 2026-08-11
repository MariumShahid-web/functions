// alert("Hello, World!");
console.log("Hi, there! This is a simple JavaScript alert and console log example.");
function sayGreet() {
    console.log("Greetings from the sayGreet function!");
}
sayGreet();
function sum(){
    console.log(5+2);
}
sum();
function calculateBmi(){
    let weight=43;
    let height = 1.524;
    let bmi=weight/(height*height);
console.log(bmi);
}
calculateBmi();

//functions with parameters
function calculatebmi(weight, height){
    console.log(weight, height);
    let bmi=weight/(height*height);
    console.log(bmi);
}
//function arguments
calculatebmi(43, 1.524);


//function to calculate area of rectangle
function areaRectangular(length, width){
let area=length*width;
console.log(area);
}
areaRectangular(5, 10);


//function to calculate area of rectangle
function simpleInterest(principal, rate,time){
    console.log(principal, rate,time)
let interest=(principal*rate*time)/100;
console.log(interest)
}
simpleInterest(1000,0.05,3)

//with return
function simpleInteresty(principal, rate,time){
let si=(principal*rate*time)/100;
return si;
}
let si=simpleInteresty(2000,1.05,5);

if(si>0){
    console.log("too much interest")
}else{
    console.log("low interest")
}

//practice
function interestp(principal,rate,time){
    let inst=(principal*rate*time)/100;
    return inst;
}
let inst=interestp(200,8,6)
if(inst>0){
    console.log("Too much interest")
}else{
    console.log("less interest")
}

//function that takes birth year and tells person age by returning
function finder(currentyear,birthyear){
let age=currentyear-birthyear
return age;
}
let age=finder(2026,2003)
console.log("your age is "+ age)