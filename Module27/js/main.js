function showMessage(){
alert("This funtion was made inside js")
}

showMessage()


function sum(number1, number2){
    return number1+number2
}

console.log(sum(5, 5));

function toCelsius(f){
    return (5/9)*(f-32)
}

console.log("54 farenheit is equal to"+ toCelsius(54)+ "celsius");

function dsFunction(){
    localvar="Digital School"
    alert(localvar);
}

function toSeconds(minutes){
    return minutes* 60
}
console.log(toSeconds(5));


var car={
    car:"Audi",
    model:"RS7 ABT",
    color:"black",
    kilometers: 39400,
    year: 2023,
    StartEngine: function(){
        alert("Vrooooooom!!!  bam bam bam")
    },

    get getkilometers(){
        return this.kilometers
    },

    set setkilometers(km) {
        this.kilometers = km;
    },
    
    get getcolor(){
        return this.color;
    },
    set setcolor(NewColor) {
        this.color = newColor
    }
}

console.log(car.getkilometers)

car.setkilometers = 150000;

console.log(car.getkilometers)