function append(value){
document.getElementById("result").value += value;
}

function clearResult(){
document.getElementById("result").value="";
}

function calculate(){

try{

let expression=
document.getElementById("result").value;

let answer=eval(expression);

document.getElementById("result").value=
answer;

}

catch{

document.getElementById("result").value=
"Error";

}

}