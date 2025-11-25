document.write("hello world")
console.log("this is a page")
console.warn("this is a page")
console.error("this is a page")
//variable declaration
/*these
are
commands
*/

// let const var

let name1="boby"
console.log(name1)
let salary=75000
console.log(salary)
console.log(typeof(salary))

salary=50000
console.log(salary)

const pi=3.14
console.log(pi)

// cannot reassign a const value
// pi=3.1418
// console.log(pi)

var isvalid=false
console.log(isvalid)


let myage
myage=19
console.log(myage)

console.log(23+24)
console.log(23-56)
console.log(23/56)
console.log(23*56)

console.log(200%20)
console.log(5**2)

let a=10
let b=20
let c

c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)

c=a++
console.log(c)

let d=++a
console.log(d)

let x=5
x+=5
console.log(x)

let y=12
y=y-5
console.log(y)

y=x*y
console.log(y)

// or and not
// or ||
// and &&
// not !
let flag1= true
let flag2= false
 
console.log(flag1==flag2) //value comparision
console.log(flag1===flag2)//value and type comparision
console.log((flag1!=flag2)||(2<3))
console.log((flag1!=flag2)&&(4<3))

// conditional operator
if(5>3){
    console.log("5 is greater than 3")
}
else if(5==3){
    console.log("5 is equal to 3")
}

let time=new Date().getHours()
console.log(time)

if(time<12){
    console.log("good morning")
}
else if(time<= 18){
    console.log("good evening")
}
else{
    console.log("good night")
}
// loops
let sum=0
for(let i=0;i<=10;i++){
    sum+=i
}
    console.log(sum)

let product=1
for(let i=1;i<=10;i++){
    product*=i
}
    console.log(product)

// reference type
// objects

let student ={
    name:"boby",
    age:22,
    hobby:"sleep"
}
console.log(student)
console.log(student.name)
console.log(student.age)
console.log(student.hobby)

let seller ={
    name:"vicks",
    product:"toys",
    place:"kochi",
    amount:1500
}
console.log(seller)
console.log(seller.name)
console.log(seller.product)
console.log(seller.place)
console.log(seller.amount)

// functions
// function definition
function add(a,b){
    return a+b

}
 let result = add(45,7)
 console.log(result)
 console.log(add(20,30))
// array

let season =["winter","summer","rainy"]
console.log(season)
console.log(season[0])

for(let i=0;i<season.length;i++){
    console.log(season[i])
}