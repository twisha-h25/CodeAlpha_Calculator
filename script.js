const display = document.getElementById("display");
const preview = document.getElementById("preview");

function appendValue(value){
    display.value += value;
    updatePreview();
}

function clearDisplay(){
    display.value = "";
    preview.textContent = "";
}

function backspace(){
    display.value = display.value.slice(0, -1);
    updatePreview();
}

function calculate(){
    try{
        display.value = eval(display.value);
        preview.textContent = "";
    }
    catch{
        display.value = "Error";
    }
}

function updatePreview(){
    try{
        if(display.value !== ""){
            preview.textContent = "= " + eval(display.value);
        } else {
            preview.textContent = "";
        }
    }
    catch{
        preview.textContent = "";
    }
}

/* Keyboard Support */
document.addEventListener("keydown", (e) => {

    const key = e.key;

    if(!isNaN(key) || ['+','-','*','/','.'].includes(key)){
        appendValue(key);
    }

    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        backspace();
    }

    else if(key === "Escape"){
        clearDisplay();
    }
});