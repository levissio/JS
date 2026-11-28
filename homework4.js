let car = {
    brand: "Toyota",
    year: 2015,
    mileage: 120000
}

if (car.mileage > 100000) {
    console.log("Car needs inspection")
}
else{
    console.log("Car is fine")
}

if (car.year < 2020) {
    console.log("Old car")
}

console.log('-------------------------------------------------------------------')

let book1 = {
    title: 'Aliens',
    author: 'Bob Bergsmann',
    year: 2016,
    price: 10
}
let book2 = {
    title: 'Operation dead',
    author: 'Tina Süßenfuchs',
    year: 2005,
    price: 20
}
let book3 = {
    title: 'All abaut snakes',
    author: 'Ivan Engelman',
    year: 2020,
    price: 16
}
let book4 = {
    title: 'Flying cats',
    author: 'Noah Giegel',
    year: 2000,
    price: 15
}

let books = [book1, book2, book3, book4]

console.log(books[0].title)
console.log(books[3].price)
console.log('')

for (const item of books) {
    console.log('The book',item.title,'title by author',item.author)
}

console.log('')

for (const item of books) {
    
        if (item.price > 10) console.log(item);
    
}

console.log('')

for (const item of books) {
    if (item.author == 'Noah Giegel') {
        console.log(books[3])
    }
}

console.log('')

let product1 = {
    name: "Bread",
    price: 2,
    quantity: 3
}

let product2 = {
    name: "Milk",
    price: 3,
    quantity: 2
}

let product3 = {
    name: "Eggs",
    price: 5,
    quantity: 1
}

cart = [product1, product2, product3]

let total = 0

for (const item of cart) {
    console.log(item.price * item.quantity)
    total + item.price * item.quantity
}

if (total > 20) {
    console.log("Free delivery!")
}
else {
    console.log("Delivery: $5")
}

console.log('-------------------------------------------------------------------')

let account = {
    login: 'RunDownHeart969',
    balance: 100,
    transactions: [50, -20, 30],
    send(friend){
        console.log(this.login,'To send',friend)
    }
}

account.send('IVAN73021')

account.transactions.push(-80)

for (const item of account.transactions) {
    account.balance += item 
}

if (account.balance < 0) {
    console.log("Account is in debt!")
}
else{
    console.log("Balance: $", account.balance)
}