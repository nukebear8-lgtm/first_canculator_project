function add(value){
    document.getElementById("display").value += value;
}

function clearDisplay(){
    document.getElementById("display").value = "";
}

function calculate(){
    let result = document.getElementById("display").value;
    try{
        document.getElementById("display").value = eval(result);
    } catch(e){
        alert("Ошибка в выражении");
    }
}

function power(){ document.getElementById("display").value += "**"; }
function squareRoot(){ document.getElementById("display").value = Math.sqrt(document.getElementById("display").value); }

function divideFractions(){
    let f1 = prompt("Введите первую дробь (пример 1/2)");
    let f2 = prompt("Введите вторую дробь (пример 3/4)");
    let a = f1.split("/"); let b = f2.split("/");
    let num1=parseFloat(a[0]), den1=parseFloat(a[1]), num2=parseFloat(b[0]), den2=parseFloat(b[1]);
    document.getElementById("display").value = (num1*den2)+"/"+(den1*num2);
}

function percent(){ document.getElementById("display").value /= 100; }
function sin(){ document.getElementById("display").value = Math.sin(document.getElementById("display").value); }
function cos(){ document.getElementById("display").value = Math.cos(document.getElementById("display").value); }
function tan(){ document.getElementById("display").value = Math.tan(document.getElementById("display").value); }
function log(){ document.getElementById("display").value = Math.log10(document.getElementById("display").value); }

function factorial(){
    let n = parseInt(document.getElementById("display").value);
    if(n<0){ alert("Факториал отрицательного числа невозможен"); return; }
    let res=1; for(let i=1;i<=n;i++) res*=i;
    document.getElementById("display").value = res;
}

function integral(){
    let a=parseFloat(prompt("Нижний предел"));
    let b=parseFloat(prompt("Верхний предел"));
    document.getElementById("display").value = (b*b/2 - a*a/2);
}

async function drawGraph(){

let func = document.getElementById("functionInput").value;

let response = await fetch("http://localhost:5000/calculate",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
function: func
})

});

let data = await response.json();

let xs = data.x;
let ys = data.y;

let canvas = document.getElementById("graphCanvas");
let ctx = canvas.getContext("2d");

ctx.clearRect(0,0,canvas.width,canvas.height);

let scale = 20;
let centerX = canvas.width/2;
let centerY = canvas.height/2;

ctx.strokeStyle = "blue";
ctx.beginPath();

for(let i=0;i<xs.length;i++){

let px = centerX + xs[i]*scale;
let py = centerY - ys[i]*scale;

if(i==0){
ctx.moveTo(px,py);
}else{
ctx.lineTo(px,py);
}

}

ctx.stroke();

}
