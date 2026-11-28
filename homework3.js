let number = [5, 12, 20, 7, 15, 33, 40, 8]
let number1 = []
let number2 = []

for (const item of number) {
    if (item % 5 == 0) {
        number1.push(item)
    }
    else{
        number2.push(item)
    }
}

console.log(number1)
console.log(number2)

let three = 30
let number3 = [5, 10, 15, 20, 25]

for (const item of number2) {
    if (item > 10) {
        console.log(item)
       
    }
}

number.push(30)


console.log(number.join(' - '))

let word = ["кот", "собака", "дом", "слон"]

for (let item of word) {
    if (item.length > 3) {
        console.log(item)
    }
}

word.push('тигр')

let result = []

for (let item of word) {
    if (item != 'дом') {
       result.push(item) 
    }
    
}

console.log(result)