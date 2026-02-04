console.log("Updated Laptop:", laptop)
let user = {
    username: "Ali2025",
    email: "ali@example.com",
    age: 22
};


console.log("Old Email:", user.email);
user.email = "ali.new@example.com";
console.log(user);
let  room = {
    roomNumber: 105,
    price: 50,
    type: "Single"
};


console.log("Old Price:", room.price);

room.price = 40;

console.log(room);

let car = {
    brand: "Honda",
    model: "Civic",
    year: 2019
};


car.owner = "Omar"; 
car["last-service-date"] = "2025-01-01";

console.log(car);
let student = {
    name: "maryam",
    grade: "A",
    school: "afbaro acdemy"
};

student.age = 18;
student["favorite-subject"] = "Physics";

console.log(student);

let item = {
    itemName: "Milk",
    price: 2,
    category: "Food"
};

item.quantity = 30;
item["discount-percentage"] = 10;

console.log(item);
let menu = {
    burger: 5,
    pizza: 8,
    juice: 3
};

for (let item in menu) {
    console.log(item, ":", menu[item]);
}
let city = {
    population: 500000,
    mayor: "Hassan",
    area: "200 sq km"
};

for (let key in city) {
    console.log(key, ":", city[key]);
}
let schedule = {
    math: "8:00 AM",
    english: "10:00 AM",
    science: "1:00 PM"
};

for (let subject in schedule) {
    console.log(subject, ":", schedule[subject]);
}


let movie = {
    title: "Inception",
    duration: "2h 30m",
    rating: 9
};

let jsonString = JSON.stringify(movie);
console.log(jsonString);
let jsonData = '{"name":"Sara","age":25,"country":"Kenya"}';

let obj = JSON.parse(jsonData);

console.log(obj.name);
console.log(obj.age);
console.log(obj.country);
let weather = {
    temperature: 32,
    humidity: "70%",
    condition: "Sunny"
};

let json = JSON.stringify(weather);  
let finalObj = JSON.parse(json);      

console.log(finalObj);
    
