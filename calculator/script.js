function cleardisplay(){
    document.getElementById("display").value = "";
}

function appendtodisplay(value){
    document.getElementById("display").value += value;
}
function calculateresult(){
    var display = document .getElementById("display");
    try{
        display.value =eval(display.value);
    } catch(errorr){
        display.value = "error";
    }
}
