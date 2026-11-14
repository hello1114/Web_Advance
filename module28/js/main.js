var button1 = document.getElementById('btn1');
var button2 = document.getElementById('btn2');
var button3 = document.getElementById('btn3');
var button4 = document.getElementById('btn4');


button1.onmouseover = function(){
alert("over");
}

button2.onclick = function(){
alert("hello");
}

button3.onmouseleave = function(){
alert("Leave");
}

button4.onmousewheel = function(){
alert("wheel");
}