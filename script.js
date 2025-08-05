let num1 = Number(prompt("Enter the num 1 :- "))
let num2 = Number(prompt("Enter the num 2 :- "))

let op = prompt("Enter the you want to opartaion (+,-,*,/,%):-")

switch (op)
{
    
    case ("+") :
        let sum = num1 + num2;
        alert(sum)
        break;

    case ("-") :
        let minus = num1 - num2;
        alert(minus)
        break;
    
    case ("*") :
        let mul = num1 * num2;
        alert(mul)
        break;

     case ("/") :
        let div = num1 / num2;
        alert(div)
        break;
    
    case ("%") :
        let mod = num1 % num2;
        alert(mod)
        break;
    
    default :
        alert("YOU ENETR THE INVAILD INPUT")
}