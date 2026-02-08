type Person={
    name:string
};

const person:Person={
    name:"John"
};

console.log(person.name)



// Annotations: TypeScript uses annotations to specify the type of a variable, function parameter, or return value.

// Strings
let myString: string = "Hello, world"
myString="new string";
console.log(myString)


// Numbers
let favNum:number=12
console.log(favNum)


// Boolean
let tsHard:boolean=true
tsHard=false;
console.log(tsHard)



// Type Inference: TypeScript can infer the type of a variable based on its initial value.
let tech="Typescript"
console.log(typeof tech) 

let age=24
console.log(typeof age)

let happpy=true
console.log(typeof happpy)


// Any Type: The any type is used when we don't know the type of a variable at compile time or when we want to bypass type checking.
let colour:any="red"
colour=10;
console.log(typeof colour)



// Function Annotation: TypeScript allows us to specify the types of function parameters and return values.
function addNum(num:number):number{
    return num+1
}
console.log(addNum(5))


// Arrow Functions: Arrow functions provide a concise syntax for writing functions.
const multiply=(num1:number,num2:number)=>num1*num2
let result1=multiply(2,10)
console.log(result1)


// Default Params Value: TypeScript allows us to set default values for function parameters if no value is provided.
function greet(name:string="Guest"){
    return `Hello ${name}`

}
let result2 = greet("John")
console.log(result2)




// Return Annotations(regular functions)
function double_num(x:number):number{
    return x*2
}
console.log(double_num(5))

// Return Annotations(arrow function)
const triple_num=(x:number):number=>x*3
console.log(triple_num(10))




// Void in TypeScript: The void type is used to indicate that a function does not return any value.
function logMessage(message:string):void{
    console.log(`Message: ${message}`)
}
logMessage("Hello, world!")




// Type Never: The never type represents values that will never occur.
// It's often used in 
// 1. Function that always throws an error.
// 2. Function that contains an infinite loop.
// 3. A variable that can never have a value assigned to it.

function throwError(message:string):never{
    throw new Error(message)
}

function infiniteLoop():never{
    while(true){}
}

let x:never;
function neverReturns():never{
    while(true){}
}

// x=neverReturns();




// Array Types in TypeScript
const numbers:number[]=[1,2,3,4]
console.log(`Numbers[]: ${numbers}`)

const strings:string[]=['a','b','c']
console.log(`Strings[]: ${strings}`)

const items:string[]=[]
items.push("Apple")
items.push("Banana")
console.log(`Items[]: ${items}`)

const numlist:number[]=[]
numlist.push(1)
numlist.push(2)
console.log(`NumList[]: ${numlist}`)




// Multidimensional Arrays in TypeScript: 
let array_1D:number[]=[1,2,3]
let array_2D:number[][]=[[4,5]]
let array_3D:number[][][]=[[[6]]]

console.log(`Array 1D: ${array_1D}`)
console.log(`Array 2D: ${array_2D}`)
console.log(`Array 3D: ${array_3D}`)



// Object Types in TypeScript
const student:{firstname:string,lastname:string,age:number}={
    firstname:"John",
    lastname:"Doe",
    age:25
}

console.log(`Student: ${student.firstname} ${student.lastname}, Age: ${student.age}`)



function printStudent():{name:string,age:number,location?:string}{
    return {
        name:"Ann",
        age:22
    }
}
console.log(`${printStudent().name}, ${printStudent().age}`)



// Type Aliases: 
type User={
    name:string,
    age:number,
    location?:string,
    readonly is_trained:boolean
}  

const userInfo=(user:User)=>{
    return `Name: ${user.name}, Age: ${user.age}, Location: ${user.location}, Trained: ${user.is_trained}`
}

console.log(userInfo({
    name:"Bob",
    age:30,
    is_trained:true
}))




// Intersction Types: Combining Multiple Types into One Type 
type AccountDetail={
    email:string,
    password:string
}

type UserProfile={
    firstname:string,
    lastname:string
}

type UserAccount=AccountDetail & UserProfile;

const userAccount=(account:UserAccount)=>{ 
    return `Email: ${account.email}, Password: ${account.password}, Firstname: ${account.firstname}, Lastname: ${account.lastname}` 
}

console.log(userAccount({
    email:"ben@gmail.com",
    password:"pass123",
    firstname:"Ben",
    lastname:"Brown"
}))


// Union Types: Defining a Type that Can Be One of Several Types 
type CustomerInfo={
    name:string,
    age:number,
    location:string,
}

type OrderDetail={
    orderId:number,
    itemId:number,
    amount:number
}

let transaction:CustomerInfo | OrderDetail = {
    // name:"John Doe",
    // age:35,
    // location:"Rome",

    orderId:1158,
    itemId:22,
    amount:10
}


const orders:(number|string)[]=[1641,"woods","paper"]
console.log(orders)





// Literal Type: Defining a Type that Can Only Be One of Several Specific Values 
let direction:"North"|"East"|"South"|"West"
direction="East"
// direction="Northwest"
console.log(direction)




// Tuples: A Fixed-Length, Fixed-Type, Fixed-structured Array 
let myTuple:[number,string]=[1,"hello"]
myTuple=[10,'Football']
console.log(myTuple)




const products:[number,string,boolean][]=[[1,"Apple",true]]
console.log(products)





// Enums: An Enumerated Type that Allows You to Define a Set of Named Constants 
enum Status {Pending, Approved, Rejected}
let orderStatus:Status=Status.Approved
console.log(orderStatus)



enum WeatherConditions{
    Sunny='sunny',
    Cloudy='cloudy',
    Rainy='rainy',
    Snowy='snowy'
}

console.log(`The current weather ist ${WeatherConditions.Sunny}.`)






// Class Properties Annotations: 
class Product {
    title:string
    price:number
    isAvailable:boolean

    constructor(title:string,price:number,isAvailable:boolean){
        this.title=title,
        this.price=price,
        this.isAvailable=isAvailable
    }
}


const product1=new Product("Laptop",900,true)
console.log(product1)





// Access Modifiers: (public, private, protected)
class PersonalInfo{
    private name:string
    public age:number
    protected location:string
  

    constructor(name:string,age:number,location:string){
        this.name=name,
        this.age=age
        this.location=location
    }

    getNameAndLocation():string{
        return `The person's name is ${this.name}. Lives in ${this.location}.`
    }
}

let p1=new PersonalInfo("Johannes",30,"Frankfurt")

// Accessing properties outside of the class:

// console.log(p1.name) // Error: Property 'name' is private and only accessible within its containing class 'PersonalInfo'.

console.log(p1.age) // public property can be accessed outside the class PersonalInfo 

// console.log(p1.location) //Error: Property 'location' is protected and only accessible within class 'PersonalInfo' and its subclasses.

//The private modifier in TypeScript is only a compile-time check - it doesn't actually enforce privacy at runtime.
// When you console.log(p1), you'll see the entire object including the private name property:
console.log(p1)

console.log(p1.getNameAndLocation()) // The person's name is Johannes. Lives in Frankfurt.




class Membership extends PersonalInfo{
    constructor(name:string,location:string){
        super(name,age,location) 
    }
}

const applicant = new Membership("Alice","Darmstadt")
console.log(applicant)




// Getters & Setters: They are used to control access to an object's properties.
//  They can be used to add validation logic when setting a property value or 
// to perform some computation before returning a property value. 

class myClass{
    private _myProperty:number=0

    get myProperty():number{
        return this._myProperty;
    }

    set myProperty(value:number){
        this._myProperty=value
    }
}

const myInstance=new myClass()
console.log(`Initial Value: ${myInstance.myProperty}`)
myInstance.myProperty=10
console.log(`Updated Value: ${myInstance.myProperty}`)






// Interfaces: They are used to define the shape of an object
interface Computer{
    name:string
    ram:number
    hdd:number
} 
const computerExample:Computer={
    name:"i7",
    ram:16,
    hdd:100
}
console.log(computerExample)
console.log(computerExample.name)
console.log(computerExample.ram)
console.log(computerExample.hdd)






interface Movie{
    readonly title:string
    ratings:number
    genre?:string
}
const movie1:Movie={
    title:"Star Wars",
    ratings:4.8,
    // genre:"Sci-Fi"
}
// movie1.title="The Matrix" // Error: Cannot assign to 'readonly' property 'title' of type 'Movie'





interface MathsOperation{
    (x:number,y:number):number
}
const add:MathsOperation=(a,b)=>a+b
console.log(add(1,1))
const subtract:MathsOperation=(a,b)=>a-b
console.log(subtract(10,1))





interface Message{
    msg_id:number
    sender:string
    receiver:string
    text:string
    greetReceiver():void
}

function sendMessage(msg:Message){
    console.log(`Hello, you have received a message from ${msg.sender}.`)
    msg.greetReceiver()
}


const message1:Message={
    msg_id:11254,
    sender:"Alex",
    receiver:"Ben",
    text:"Hope you're doing well.",
    greetReceiver(){
        console.log(`Hi, ${this.receiver}! ${this.text}`)
    }
}
const message2:Message={
    msg_id:11255,
    sender:"Cassie",
    receiver:"Ben",
    text:"Where are you?",
    greetReceiver(){
        console.log(`Hello, ${this.receiver}! ${this.text}`)
    }
}

sendMessage(message1)
sendMessage(message2)





interface Song{
    title:string,
    artist:string,
    year:number
    printSongInfo(title:string,artist:string,year:number):string
}
const song1:Song={
    title:"Shape of You",
    artist:"Ed Sheeran",
    year:2017,
    printSongInfo:(title:string,artist:string,year)=>{
        return `This is ${title} by ${artist} from the year ${year}`
    }
}

console.log(song1.printSongInfo(song1.title,song1.artist,song1.year))








interface MovieDetails{
    readonly title:string,
    ratings:number,
    printMovieDetails(title:string,ratings:number,price:number):string|number
}
interface MovieGenre extends MovieDetails{
    genre:string
}
const mv1:MovieGenre={
    title:"Inception",
    genre:"Sci-Fi",
    ratings:8.5,
    printMovieDetails(title:string,price:number,ratings:number):string|number{
        return `Movie Title: ${title}, Price: ${price}, Ratings: ${ratings}`
    }
}
const m = mv1.printMovieDetails("The Godfather",20,9)
console.log(m)






interface Vehicle {
    start():void
    stop():void
}
class Car implements Vehicle{
    start():void{
        console.log("Car is starting")
    }
    stop():void{
        console.log("Car is stopping")
    }
}
const myCar=new Car()
myCar.start()
myCar.stop()




// Declaration Merging: 


// Original Interface
interface Ship{
    name:string
    sail():void
}

// Extended Interface
interface Ship {
    engine:string
    dock():void
}

const myShip:Ship={
    name:"Fridvik",
    engine:"Solar",
    sail(){
        console.log("Sailing")
    },
    dock(){
        console.log("Docking")
    }
}
myShip.sail()
myShip.dock()
console.log(myShip.name)
console.log(myShip.engine)
console.log(myShip)



// Generics: 
// function printNumber(item:number,defaultVal:number):[number,number]{
//     return [item,defaultVal]
// }
// const num=printNumber(10,5)
// console.log(num)

// function printString(item:string,defaultVal:string):[string,string]{
//     return [item,defaultVal]
// }
// const str=printString("pizza","steaks")
// console.log(str)

// function printBoolean(item:boolean,defaultVal:boolean):[boolean,boolean]{
//     return [item,defaultVal]
// }
// const bool=printBoolean(true,false)
// console.log(bool)

// function printSomething(item:any,defaultVal:any):[any,any]{
//     return [item,defaultVal]
// }
// const sth=printSomething(34,"chocolate")
// console.log(sth)

function uniqueDataTypesFunc<T>(item:T,defaultVal:T):[T,T]{
    return [item,defaultVal]
}
const num=uniqueDataTypesFunc<number>(10,20)
console.log(num)

const str=uniqueDataTypesFunc<string>("pizza","steaks")
console.log(str)

const bool=uniqueDataTypesFunc<boolean>(true,false)
console.log(bool)


interface Cat{
    name:string
    breed:string
}
const cat1=uniqueDataTypesFunc<Cat>({name:"Whiskers",breed:"Siamese"},{name:"Mitty",breed:"Persian"})
console.log(cat1)


function getRandomKeyValuePair<T>(obj:{[key:string]:T}):{
    key:string,
    value:T
}{
    const keys=Object.keys(obj)

      if (keys.length === 0) {
        throw new Error("Object is empty")
    }


    const randomKey=keys[Math.floor(Math.random()*keys.length)]!
    return {key:randomKey,value:obj[randomKey]!}
}

const stringObj={
    a:"apple",
    b:"banana",
    c:"cherry"
}
const randStrPair=getRandomKeyValuePair<string>(stringObj)
console.log(randStrPair)

const numberObj={
    one:1,
    two:2,
    three:2
}
const randNumPair=getRandomKeyValuePair<number>(numberObj)
console.log(randNumPair)



function filterArray<T>(array:T[],condition:(item:T)=>boolean):T[]{
    return array.filter((item)=>condition(item))
}
const numArr=[1,2,3,4,5,6,7,8,9,10]
const evenNums=filterArray<number>(numArr,(num)=>num%2===0)
console.log(evenNums)

const strArr=["apple","banana","cherry","date"]
const shortStr=filterArray<string>(strArr,(str)=>str.length<6)
console.log(shortStr)



interface Fruit{
    name:string
    color:string
}
const fruitArray:Fruit[]=[
    {name:"Apple",color:"red"},
    {name:"Banana",color:"yellow"},
    {name:"Cherry",color:"red"}
]
const redFruits=filterArray<Fruit>(fruitArray,(fruit)=>fruit.color==="red")
console.log(redFruits)




function reversePair<T,U>(val1:T,val2:U):[U,T]{
    return [val2,val1]
}
const reversedPair=reversePair<string,number>("orange",42)
console.log(reversedPair)




class Box<T>{
    private content:T

    constructor(initialContent:T){
        this.content=initialContent
    }

    getContent():T{
        return this.content
    }

    setContent(newContent:T):void{
        this.content=newContent
    }
}

const strBox=new Box<string>("Hello TypeScript")
console.log(strBox.getContent())
strBox.setContent("TypeScript is awesome!")
console.log(strBox.getContent())


const numBox=new Box<number>(2026)
console.log(numBox.getContent())
numBox.setContent(2027)
console.log(numBox.getContent())




// Type Narrowing: Checking the type of a variable at runtime. This can be done using `typeof`, `instanceof`, and custom type guards.


// Type Guards: Functions that return a boolean value to determine if a variable is of a certain type or not. 
// This allows for more specific type handling within conditional blocks and switch statements.







// typeof: 
type myType=string|number

function isString(value:myType):void{
    if(typeof value==='string'){
        console.log(`${value} is a string`)
    }else{
        console.log(`${value} is not a string`)
    }
}
isString("Hello TypeScript") // "Hello TypeScript" is a string
isString(2026) // 2026 is not a string



// Instanceof: A keyword that checks if an object is an instance of a particular class. 
class Hungry{
    eat():void{
        console.log("Nom Nom")
    }
}
class Thirsty{
    drink():void{
        console.log("Gulp Gulp")
    }
}
function checkNeed(intake:Hungry|Thirsty):void{
    if(intake instanceof Hungry){
        intake.eat()
    }else if(intake instanceof Thirsty){
        intake.drink()
    }else{
        throw new Error("Unknown Intake")
    }
}

const hunger=new Hungry()
const thirst=new Thirsty()

console.log(hunger)
console.log(thirst)

checkNeed(hunger)
checkNeed(thirst)







// Intersection Type: A type that combines multiple types into one type. 
type Employee={
    id:number
    name:string
}
type Manager={
    department:string
    role:string
}
type EmployeeManagerInfo=Employee&Manager
const manager:EmployeeManagerInfo={
    id:141,
    name:"John",
    department:"Sales",
    role:"Manager"
}
console.log(manager.id)
console.log(manager.name)
console.log(manager.department)
console.log(manager.role)





