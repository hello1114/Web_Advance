var x = 1;

if(x > 2){
    console.log("x value is greater than two");
}else{
    console.log("x is less than two");
}

var input = document.getElementById("input_id");
var button = document.getElementById("btn_id");
var text = document.getElementById("text_id");

button.onclick = function(){
    text.innerHTML = input.value;
}

var input = document.getElementById("input1_id");
var button = document.getElementById("input2_id");
var text = document.getElementById("btn2_id");
var ans = document.getElementById("answer");

button2.addEventListener("click", function() {
    ans.innerHTML = parseInt(input1.value) + parseInt(input2.value);
});