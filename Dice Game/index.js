function getNum(){
    var random = Math.floor(Math.random() * 6) + 1;
    return random;
}

var numOne = getNum();
var numTwo = getNum();

var imgSource = "./images/";

var img1 = document.querySelectorAll("img")[0];
var img2 = document.querySelectorAll("img")[1];

var heading = document.querySelector(".container h1");

img1.setAttribute("src",imgSource + "dice" + numOne + ".png");
img2.setAttribute("src",imgSource + "dice" + numTwo + ".png");

if(numOne == numTwo){
    heading.textContent = "Draw";
}else if(numOne > numTwo){
    heading.textContent = "Player One Wins!";
}else{
    heading.textContent = "Player Two Wins!";
}








