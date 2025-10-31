let i = 11;
for (i == 0; i < 20; i++) {
    console.log(i);
}
for (i == 0; i > 10; i--) {
    console.log(i);
}
const names = ["Tuchs", "Emils", "Lauris", "Andris", "Markoss"];
console.log(names[0], names[2]);
const garums = names.length;
console.log("Draugu Skaits:", garums);

for (let i = 0; i < garums; i++) {
    console.log(`${i + 1}. ${names[i]}`);
};

