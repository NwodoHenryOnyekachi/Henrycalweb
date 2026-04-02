
document.addEventListener("DOMContentLoaded", function () {

const expressionInput = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(function(button){

button.addEventListener("click", function(){

const value = button.textContent;

if(button.classList.contains("clear")){
expressionInput.value = "";
resultDisplay.textContent = "0";
}

else if(button.classList.contains("delete")){
expressionInput.value = expressionInput.value.slice(0,-1);
}

else if(button.classList.contains("equals")){

try{
resultDisplay.textContent = eval(expressionInput.value);
}
catch{
resultDisplay.textContent = "Error";
}

}

else{
expressionInput.value += value;
}

});

});

});