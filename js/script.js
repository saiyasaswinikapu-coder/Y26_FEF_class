let name = "SAI";
const age = 18;

document.getElementById("StudentName").textContent = "Name :" + name;

document.getElementById("StudentAge").textContent = "Age :" + age;
//useing inner html//
// document.getElementBYId("result").innerHTML = "Name" + name + "<br>Age:" + age;//

document.getElementBYId("result").innerHTML = "Name" + name + "<br>Age:" + age;

document.write("Name :" + name + "<br>");
document.write("Age:" + age);

function greeting()
{
    alert("hello everyone");
}
greeting();

let s_name ="sai";
let c1 = 90;
let c2 = 92;
let c3 = 89;

function Total(a,b,c){
    return a+b+c;
}

let sum = Total(c1,c2,c3);
document.write("Total marks is :" + sum);

let avg = Average(sum);
document.write("Average marks is :" + avg);
