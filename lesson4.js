// let user = {
//     name: "John",
//     age: 15,
//     email: "john@example.com",
//     grades: [85, 90, 78, 92],
// }
// //выводим имя пользователя двумя способами
// console.log(user.name); // Output: John
// console.log(user['name']) // Output: John

// user.city = "New York"; // добавляем новое свойство city

// console.log(user);

// user.age = 16; // изменяем возраст пользователя
// user.age += 1; // увеличиваем возраст на 1

// if (user.age >= 18) {
//     console.log("User is an adult.");
// }
// else{
//     console.log("User is a minor.");
// }

// user.grades.push(95); // добавляем новую оценку в массив grades

// console.log(user.grades); // Output: [85, 90, 78, 92, 95]

// let products = [
//     { name: "Laptop", price: 1000 },
//     { name: "Phone", price: 500 }
// ];
// console.log(products[0].name); // Output: Laptop
// console.log(products[1].price); // Output: 500

// //пройтись по списку
// for (let product of products){
//     console.log(`Product: ${product.name}, Price: ${product.price}`);
// }
// //фильтрация продуктов по цене
// for (let product of products){
//     if (product.price > 600){
//         console.log("Expensive product: " + product.name);
//     }
// }

let student = {
    name : 'Anna',
    age : 20,
    university : 'MSU',
    courses : ["Math", "Physics", "CS"]
}

console.log(student.name);
console.log(student['name'])

student.gpa = 4.5
student.age = 21
student.gpa += 0.1
student.courses.push('English')

console.log(student)

