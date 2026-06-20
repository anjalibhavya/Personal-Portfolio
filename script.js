function showMessage(){

alert("Welcome to my portfolio!");

}



function sendMessage(){

let name =
document.querySelector("input").value;


if(name===""){

alert("Please enter your name");

}

else{

alert(
"Thank you "+name+
"! Message sent successfully"
);

}

}