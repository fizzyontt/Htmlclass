
import {main} from "./main.js"



var button = document.querySelector("#btn");
var weights = document.getElementById("weight");
var heights = document.getElementById("height");
var h1 = document.getElementById("result");
 

 button.addEventListener("click",function(){
    console.log(1)
   h1.innerHTML = main(weights.value,heights.value);
 })