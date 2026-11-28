function welcome() {
    console.log('Hello!')
}

welcome();

function menu() {
    console.log('Apple')
    console.log('Pear')
    console.log('Banana')
    console.log('Peach')
}

menu();

function welcome2(namw) {
    console.log('Hello',namw)
}

welcome2('banananananeninenowwew');

function summa(a,b) {
    console.log(a+b)
}

summa(70,80);

function minus(a,b) {
    console.log(a-b)
}

minus(13,24);

function mult(a,b) {
    console.log(a*b)
}

mult(57,68);

function div(a,b) {
    console.log(a/b)
}

div(911,102);

function quader(a) {
    console.log(a*a)
}

quader(111);

function CH(a) {
    if (a >= 16) {
        console.log('You can take part.')
    }
    else{
        console.log('You can not take part.')
    }
}

CH(12);

function check(grade) {
    if (grade >= 90) {
        console.log('A')
    }
    else if (grade >= 80){
        console.log('B')
    }
    else if (grade >= 70){
        console.log('C')
    }
    else if (grade >= 60){
        console.log('D')
    }
    else if (grade >= 50){
        console.log('E')
    }
    else{
        console.log('F')
    }
}

check(93);
check(86);
check(70);
check(68);
check(52);
check(45);

function even(number) {
    if (number % 2 == 0) {
        console.log('The number is even.')
    }
    else{
        console.log('The number is not even.')
    }
}

even(67);
even(476);
even(5462);
even(9685);