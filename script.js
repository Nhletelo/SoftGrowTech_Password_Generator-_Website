function generatePassword(){

let length = document.getElementById("length").value;
let includeUpper = document.getElementById("uppercase").checked;
let includeNumbers = document.getElementById("numbers").checked;
let includeSymbols = document.getElementById("symbols").checked;

let lower = "abcdefghijklmnopqrstuvwxyz";
let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numbers = "0123456789";
let symbols = "!@#$%^&*()_+{}[]<>?";

let characters = lower;

if(includeUpper) characters += upper;
if(includeNumbers) characters += numbers;
if(includeSymbols) characters += symbols;

let password = "";

for(let i=0;i<length;i++){
let randomIndex = Math.floor(Math.random() * characters.length);
password += characters[randomIndex];
}

document.getElementById("password").value = password;

}

function copyPassword(){

let passwordField = document.getElementById("password");

passwordField.select();
passwordField.setSelectionRange(0,999);

navigator.clipboard.writeText(passwordField.value);

alert("Password copied!");
}