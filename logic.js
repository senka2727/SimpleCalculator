let CurrentInputA = "";
let CurrentInputB = "";
let CurrentMathOperation = "";

function UpdateDisplay(){
    document.getElementsByClassName("Display")[0].innerText = `${CurrentInputA} ${CurrentMathOperation} ${CurrentInputB}`;
}

UpdateDisplay();

//NumberButtons
let NumberButtons = document.getElementsByClassName("Button");

for(let i = 0; i < NumberButtons.length; i++){
    NumberButtons[i].onclick = function(){
        if(CurrentMathOperation == ""){
            if(CurrentInputA.length < 6) CurrentInputA += NumberButtons[i].innerText;
        } else{
            if(CurrentInputB.length < 6) CurrentInputB += NumberButtons[i].innerText;
        }
        
        UpdateDisplay();
    };
}

//MathButtons
let MathButtons = document.getElementsByClassName("MathButton");

for(let i = 0; i < MathButtons.length; i++){
    MathButtons[i].onclick = function(){
        CurrentMathOperation = MathButtons[i].innerText;
        UpdateDisplay();
    };
}

//Equals Button
document.getElementById("SubmitButton").onclick = function(){
    if(CurrentInputA == "" || CurrentInputB == "") return;

    switch(CurrentMathOperation){
        case "+":
            CurrentInputA = (Number(CurrentInputA) + Number(CurrentInputB)).toString();
            break;
        case "-":
            CurrentInputA = (Number(CurrentInputA) - Number(CurrentInputB)).toString();
            break;
        case "*":
            CurrentInputA = (Number(CurrentInputA) * Number(CurrentInputB)).toString();
            break;
        case "/":
            CurrentInputA = (Number(CurrentInputA) / Number(CurrentInputB)).toString();
            break;
        case "^":
            CurrentInputA = (Number(CurrentInputA) ** Number(CurrentInputB)).toString();
            break;
    }

    CurrentInputB = "";
    CurrentMathOperation = "";

    if(CurrentInputA.length > 16) CurrentInputA = "Error: to big number";

    UpdateDisplay();
};

//Backspace and clear
document.getElementById("BackspaceButton").onclick = function(){
    if(CurrentInputB.length > 0){
        CurrentInputB = CurrentInputB.slice(0, CurrentInputB.length - 1);
    } else if(CurrentMathOperation != ""){
        CurrentMathOperation = "";
    } else {
        if(CurrentInputA.length == 0) return;

        CurrentInputA = CurrentInputA.slice(0, CurrentInputA.length - 1);
    }

    UpdateDisplay();
}


document.getElementById("ClearButton").onclick = function(){
    CurrentInputA = "";
    CurrentInputB = "";
    CurrentMathOperation = "";

    UpdateDisplay();
}

