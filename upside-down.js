let inputString = "sveiki";

function reverseString(inputString) {
    return inputString.split("").reverse().join("");
}
console.log("Oriģināls: " + inputString);
console.log("Apgriezts: " + reverseString(inputString));