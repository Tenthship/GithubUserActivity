const ps = require("prompt-sync")
const prompt = ps()

let name = prompt("Enter your github username: ")

fetch(`https://api.github.com/users/${name}/events`)
    .then(response => console.log(response))
    .catch(error => console.error(error))