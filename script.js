let calinput = document.getElementById('inputclass');
let string="";
let calbutton = document.querySelectorAll('button');
let arr = Array.from(calbutton);
let operator = "";
let currentval = "";
let previousval = "";
let resultdisplayed=false;
let helpvar;

function addval(currentval, previousval) {
    let res = Number(currentval) + Number(previousval);
    calinput.value = res;
}

function subval(currentval, previousval) {
    let res = Number(currentval) - Number(previousval);
    calinput.value = res;
}

function mulval(currentval, previousval) {
    let res = Number(currentval) * Number(previousval);
    calinput.value = res;
}

function divval(currentval, previousval) {
    let res = Number(currentval) / Number(previousval);
    calinput.value = res;
}

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerText == '=') {
            resultdisplayed=true;
           if (operator == '+') {
                addval(currentval, previousval);
            }
            else if (operator == '-') {
                subval(currentval, previousval);
            }
            else if (operator == '*') {
                mulval(currentval, previousval);
            }
            else if (operator == '/') {
                divval(currentval, previousval);
            }
        }

        else if ((e.target.innerText != '+' && e.target.innerText != '-' && e.target.innerText != '*' && e.target.innerText != '/') && operator == "" && e.target.innerText!='C') {
            currentval += e.target.innerText;
            string=currentval;
            calinput.value= string;
            // string="";
        }
        else if ((e.target.innerText == '+' || e.target.innerText == '-' || e.target.innerText == '*' || e.target.innerText == '/') && e.target.innerText!='C') {
            operator = e.target.innerText;
            string+=operator;
            calinput.value= string;
            // string="";
        }
        else if (e.target.innerText == 'C') {
            currentval = "";
            previousval = "";
            operator = "";
            calinput.value = "";
            // string="";

        }
        else if(resultdisplayed==true){
            currentval = "";
            previousval = "";
            operator = "";
            calinput.value = "";
            string="";
            resultdisplayed=false;
        }
        else {
            if (operator != "") {
                previousval += e.target.innerText;
                helpvar=e.target.innerText;
                string+=helpvar;
                calinput.value = string;
                // string="";
            }
        }
    });
});
