const person = {
    "name": "Kristaps",
    "age": "64",
    "gender": "Vīrietis",
    "isStudent": true,
    "course": "PT2024",
}
console.log(
    "Vārds:", person.name,
    "\nVecums:", person.age,
    "\nDzimums:", person.gender,
    "\nKurss", person.course,
)
if (person.age > 17) {
    console.log("Pilngadīgs")
} else { console.log("Nepilgadīgs") }

if (person.isStudent = true) {
    console.log("Students")
} else { console.log("Bomzis") }