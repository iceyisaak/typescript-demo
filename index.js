var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var person = {
    name: "John"
};
console.log(person.name);
// Annotations: TypeScript uses annotations to specify the type of a variable, function parameter, or return value.
// Strings
var myString = "Hello, world";
myString = "new string";
console.log(myString);
// Numbers
var favNum = 12;
console.log(favNum);
// Boolean
var tsHard = true;
tsHard = false;
console.log(tsHard);
// Type Inference: TypeScript can infer the type of a variable based on its initial value.
var tech = "Typescript";
console.log(typeof tech);
var age = 24;
console.log(typeof age);
var happpy = true;
console.log(typeof happpy);
// Any Type: The any type is used when we don't know the type of a variable at compile time or when we want to bypass type checking.
var colour = "red";
colour = 10;
console.log(typeof colour);
// Function Annotation: TypeScript allows us to specify the types of function parameters and return values.
function addNum(num) {
    return num + 1;
}
console.log(addNum(5));
// Arrow Functions: Arrow functions provide a concise syntax for writing functions.
var multiply = function (num1, num2) { return num1 * num2; };
var result1 = multiply(2, 10);
console.log(result1);
// Default Params Value: TypeScript allows us to set default values for function parameters if no value is provided.
function greet(name) {
    if (name === void 0) { name = "Guest"; }
    return "Hello ".concat(name);
}
var result2 = greet("John");
console.log(result2);
// Return Annotations(regular functions)
function double_num(x) {
    return x * 2;
}
console.log(double_num(5));
// Return Annotations(arrow function)
var triple_num = function (x) { return x * 3; };
console.log(triple_num(10));
// Void in TypeScript: The void type is used to indicate that a function does not return any value.
function logMessage(message) {
    console.log("Message: ".concat(message));
}
logMessage("Hello, world!");
// Type Never: The never type represents values that will never occur.
// It's often used in 
// 1. Function that always throws an error.
// 2. Function that contains an infinite loop.
// 3. A variable that can never have a value assigned to it.
function throwError(message) {
    throw new Error(message);
}
function infiniteLoop() {
    while (true) { }
}
var x;
function neverReturns() {
    while (true) { }
}
// x=neverReturns();
// Array Types in TypeScript
var numbers = [1, 2, 3, 4];
console.log("Numbers[]: ".concat(numbers));
var strings = ['a', 'b', 'c'];
console.log("Strings[]: ".concat(strings));
var items = [];
items.push("Apple");
items.push("Banana");
console.log("Items[]: ".concat(items));
var numlist = [];
numlist.push(1);
numlist.push(2);
console.log("NumList[]: ".concat(numlist));
// Multidimensional Arrays in TypeScript: 
var array_1D = [1, 2, 3];
var array_2D = [[4, 5]];
var array_3D = [[[6]]];
console.log("Array 1D: ".concat(array_1D));
console.log("Array 2D: ".concat(array_2D));
console.log("Array 3D: ".concat(array_3D));
// Object Types in TypeScript
var student = {
    firstname: "John",
    lastname: "Doe",
    age: 25
};
console.log("Student: ".concat(student.firstname, " ").concat(student.lastname, ", Age: ").concat(student.age));
function printStudent() {
    return {
        name: "Ann",
        age: 22
    };
}
console.log("".concat(printStudent().name, ", ").concat(printStudent().age));
var userInfo = function (user) {
    return "Name: ".concat(user.name, ", Age: ").concat(user.age, ", Location: ").concat(user.location, ", Trained: ").concat(user.is_trained);
};
console.log(userInfo({
    name: "Bob",
    age: 30,
    is_trained: true
}));
var userAccount = function (account) {
    return "Email: ".concat(account.email, ", Password: ").concat(account.password, ", Firstname: ").concat(account.firstname, ", Lastname: ").concat(account.lastname);
};
console.log(userAccount({
    email: "ben@gmail.com",
    password: "pass123",
    firstname: "Ben",
    lastname: "Brown"
}));
var transaction = {
    // name:"John Doe",
    // age:35,
    // location:"Rome",
    orderId: 1158,
    itemId: 22,
    amount: 10
};
var orders = [1641, "woods", "paper"];
console.log(orders);
// Literal Type: Defining a Type that Can Only Be One of Several Specific Values 
var direction;
direction = "East";
// direction="Northwest"
console.log(direction);
// Tuples: A Fixed-Length, Fixed-Type, Fixed-structured Array 
var myTuple = [1, "hello"];
myTuple = [10, 'Football'];
console.log(myTuple);
var products = [[1, "Apple", true]];
console.log(products);
// Enums: An Enumerated Type that Allows You to Define a Set of Named Constants 
var Status;
(function (Status) {
    Status[Status["Pending"] = 0] = "Pending";
    Status[Status["Approved"] = 1] = "Approved";
    Status[Status["Rejected"] = 2] = "Rejected";
})(Status || (Status = {}));
var orderStatus = Status.Approved;
console.log(orderStatus);
var WeatherConditions;
(function (WeatherConditions) {
    WeatherConditions["Sunny"] = "sunny";
    WeatherConditions["Cloudy"] = "cloudy";
    WeatherConditions["Rainy"] = "rainy";
    WeatherConditions["Snowy"] = "snowy";
})(WeatherConditions || (WeatherConditions = {}));
console.log("The current weather ist ".concat(WeatherConditions.Sunny, "."));
// Class Properties Annotations: 
var Product = /** @class */ (function () {
    function Product(title, price, isAvailable) {
        this.title = title,
            this.price = price,
            this.isAvailable = isAvailable;
    }
    return Product;
}());
var product1 = new Product("Laptop", 900, true);
console.log(product1);
// Access Modifiers: (public, private, protected)
var PersonalInfo = /** @class */ (function () {
    function PersonalInfo(name, age, location) {
        this.name = name,
            this.age = age;
        this.location = location;
    }
    PersonalInfo.prototype.getNameAndLocation = function () {
        return "The person's name is ".concat(this.name, ". Lives in ").concat(this.location, ".");
    };
    return PersonalInfo;
}());
var p1 = new PersonalInfo("Johannes", 30, "Frankfurt");
// Accessing properties outside of the class:
// console.log(p1.name) // Error: Property 'name' is private and only accessible within its containing class 'PersonalInfo'.
console.log(p1.age); // public property can be accessed outside the class PersonalInfo 
// console.log(p1.location) //Error: Property 'location' is protected and only accessible within class 'PersonalInfo' and its subclasses.
//The private modifier in TypeScript is only a compile-time check - it doesn't actually enforce privacy at runtime.
// When you console.log(p1), you'll see the entire object including the private name property:
console.log(p1);
console.log(p1.getNameAndLocation()); // The person's name is Johannes. Lives in Frankfurt.
var Membership = /** @class */ (function (_super) {
    __extends(Membership, _super);
    function Membership(name, location) {
        return _super.call(this, name, age, location) || this;
    }
    return Membership;
}(PersonalInfo));
var applicant = new Membership("Alice", "Darmstadt");
console.log(applicant);
// Getters & Setters: They are used to control access to an object's properties.
//  They can be used to add validation logic when setting a property value or 
// to perform some computation before returning a property value. 
var myClass = /** @class */ (function () {
    function myClass() {
        this._myProperty = 0;
    }
    Object.defineProperty(myClass.prototype, "myProperty", {
        get: function () {
            return this._myProperty;
        },
        set: function (value) {
            this._myProperty = value;
        },
        enumerable: false,
        configurable: true
    });
    return myClass;
}());
var myInstance = new myClass();
console.log("Initial Value: ".concat(myInstance.myProperty));
myInstance.myProperty = 10;
console.log("Updated Value: ".concat(myInstance.myProperty));
var computerExample = {
    name: "i7",
    ram: 16,
    hdd: 100
};
console.log(computerExample);
console.log(computerExample.name);
console.log(computerExample.ram);
console.log(computerExample.hdd);
var movie1 = {
    title: "Star Wars",
    ratings: 4.8,
    // genre:"Sci-Fi"
};
var add = function (a, b) { return a + b; };
console.log(add(1, 1));
var subtract = function (a, b) { return a - b; };
console.log(subtract(10, 1));
function sendMessage(msg) {
    console.log("Hello, you have received a message from ".concat(msg.sender, "."));
    msg.greetReceiver();
}
var message1 = {
    msg_id: 11254,
    sender: "Alex",
    receiver: "Ben",
    text: "Hope you're doing well.",
    greetReceiver: function () {
        console.log("Hi, ".concat(this.receiver, "! ").concat(this.text));
    }
};
var message2 = {
    msg_id: 11255,
    sender: "Cassie",
    receiver: "Ben",
    text: "Where are you?",
    greetReceiver: function () {
        console.log("Hello, ".concat(this.receiver, "! ").concat(this.text));
    }
};
sendMessage(message1);
sendMessage(message2);
var song1 = {
    title: "Shape of You",
    artist: "Ed Sheeran",
    year: 2017,
    printSongInfo: function (title, artist, year) {
        return "This is ".concat(title, " by ").concat(artist, " from the year ").concat(year);
    }
};
console.log(song1.printSongInfo(song1.title, song1.artist, song1.year));
var mv1 = {
    title: "Inception",
    genre: "Sci-Fi",
    ratings: 8.5,
    printMovieDetails: function (title, price, ratings) {
        return "Movie Title: ".concat(title, ", Price: ").concat(price, ", Ratings: ").concat(ratings);
    }
};
var m = mv1.printMovieDetails("The Godfather", 20, 9);
console.log(m);
var Car = /** @class */ (function () {
    function Car() {
    }
    Car.prototype.start = function () {
        console.log("Car is starting");
    };
    Car.prototype.stop = function () {
        console.log("Car is stopping");
    };
    return Car;
}());
var myCar = new Car();
myCar.start();
myCar.stop();
var myShip = {
    name: "Fridvik",
    engine: "Solar",
    sail: function () {
        console.log("Sailing");
    },
    dock: function () {
        console.log("Docking");
    }
};
myShip.sail();
myShip.dock();
console.log(myShip.name);
console.log(myShip.engine);
console.log(myShip);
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
function uniqueDataTypesFunc(item, defaultVal) {
    return [item, defaultVal];
}
var num = uniqueDataTypesFunc(10, 20);
console.log(num);
var str = uniqueDataTypesFunc("pizza", "steaks");
console.log(str);
var bool = uniqueDataTypesFunc(true, false);
console.log(bool);
var cat1 = uniqueDataTypesFunc({ name: "Whiskers", breed: "Siamese" }, { name: "Mitty", breed: "Persian" });
console.log(cat1);
function getRandomKeyValuePair(obj) {
    var keys = Object.keys(obj);
    if (keys.length === 0) {
        throw new Error("Object is empty");
    }
    var randomKey = keys[Math.floor(Math.random() * keys.length)];
    return { key: randomKey, value: obj[randomKey] };
}
var stringObj = {
    a: "apple",
    b: "banana",
    c: "cherry"
};
var randStrPair = getRandomKeyValuePair(stringObj);
console.log(randStrPair);
var numberObj = {
    one: 1,
    two: 2,
    three: 2
};
var randNumPair = getRandomKeyValuePair(numberObj);
console.log(randNumPair);
function filterArray(array, condition) {
    return array.filter(function (item) { return condition(item); });
}
var numArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var evenNums = filterArray(numArr, function (num) { return num % 2 === 0; });
console.log(evenNums);
var strArr = ["apple", "banana", "cherry", "date"];
var shortStr = filterArray(strArr, function (str) { return str.length < 6; });
console.log(shortStr);
var fruitArray = [
    { name: "Apple", color: "red" },
    { name: "Banana", color: "yellow" },
    { name: "Cherry", color: "red" }
];
var redFruits = filterArray(fruitArray, function (fruit) { return fruit.color === "red"; });
console.log(redFruits);
function reversePair(val1, val2) {
    return [val2, val1];
}
var reversedPair = reversePair("orange", 42);
console.log(reversedPair);
var Box = /** @class */ (function () {
    function Box(initialContent) {
        this.content = initialContent;
    }
    Box.prototype.getContent = function () {
        return this.content;
    };
    Box.prototype.setContent = function (newContent) {
        this.content = newContent;
    };
    return Box;
}());
var strBox = new Box("Hello TypeScript");
console.log(strBox.getContent());
strBox.setContent("TypeScript is awesome!");
console.log(strBox.getContent());
var numBox = new Box(2026);
console.log(numBox.getContent());
numBox.setContent(2027);
console.log(numBox.getContent());
function isString(value) {
    if (typeof value === 'string') {
        console.log("".concat(value, " is a string"));
    }
    else {
        console.log("".concat(value, " is not a string"));
    }
}
isString("Hello TypeScript"); // "Hello TypeScript" is a string
isString(2026); // 2026 is not a string
// Instanceof: A keyword that checks if an object is an instance of a particular class. 
var Hungry = /** @class */ (function () {
    function Hungry() {
    }
    Hungry.prototype.eat = function () {
        console.log("Nom Nom");
    };
    return Hungry;
}());
var Thirsty = /** @class */ (function () {
    function Thirsty() {
    }
    Thirsty.prototype.drink = function () {
        console.log("Gulp Gulp");
    };
    return Thirsty;
}());
function checkNeed(intake) {
    if (intake instanceof Hungry) {
        intake.eat();
    }
    else if (intake instanceof Thirsty) {
        intake.drink();
    }
    else {
        throw new Error("Unknown Intake");
    }
}
var hunger = new Hungry();
var thirst = new Thirsty();
console.log(hunger);
console.log(thirst);
checkNeed(hunger);
checkNeed(thirst);
var manager = {
    id: 141,
    name: "John",
    department: "Sales",
    role: "Manager"
};
console.log(manager.id);
console.log(manager.name);
console.log(manager.department);
console.log(manager.role);
