function staticName(name) {
    return name;
}
console.log(staticName("Matīss"));

function oneToTen(i) {
    for (i == 0; i < 11; i++) {
        console.log(i);
    }
}
console.log(oneToTen(1))

function sequence(num1, num2) {
    let result = [];
    for (let i = num1; i <= num2; i++) {
        result.push(i);
    }
    return result;
}
console.log(sequence(5, 8));