const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}

function square(){
    try{
        let value = Number(display.value);

        if(display.value === ""){
            display.value = "Enter Number";
            return;
        }

        display.value = value * value;
    }
    catch(error){
        display.value = "Error";
    }
}

function cube(){
    try{
        let value = Number(display.value);

        if(display.value === ""){
            display.value = "Enter Number";
            return;
        }

        display.value = value * value * value;
    }
    catch(error){
        display.value = "Error";
    }
}