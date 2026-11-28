// let games = ['Minecraft','Roblox','Among Us','Brawl Stars']

// console.log(games)
// console.log(games[0])
// console.log(games[3])
// console.log(games[games.length - 3])

// games.push('G.T.A.6')

// console.log(games)

// games.pop()

// console.log(games)

// let pop_el = games.pop()

// console.log(pop_el)

// games.push(pop_el)

// console.log(games)

// for (const item of games) {
//     console.log(item+' ');
// }

// console.log(games.join(' '))

// const numberse = [3, 8, 1, 12, 5, 6, 7];
// const evenNumbers = [];

// for (const item of numberse) {
//     if (item % 2 == 0) {
//         evenNumbers.push(item)
//     }
// }
// console.log(evenNumbers)

// const numbers = [5, -3, 8, -12, 6, 9, -4, 10];

// const positive = [];
// const negative = [];
// const divisible = [];

// for (const item of numbers) {
//     if (item > 0) {
//         positive.push(item)
//     }
//     if (item < 0) {
//         negative.push(item)
//     }
//     if (item % 2 == 0 || item % 3 == 0) {
//         divisible.push(item)
//     }
// }
// console.log(positive)
// console.log(negative)
// console.log(divisible)

let grade = [5, 3, 4, 2, 5, 4, 3, 5, 2, 4]

const good = []
const ok = []
const bad = []

for (const item of grade) {
    if (item == 5) {
        good.push(item);
    }
    if (item == 4) {
        ok.push(item)
    }
    if (item < 4) {
        bad.push(item)
    }
}

console.log(grade)
console.log(good)
console.log(ok)
console.log(bad)