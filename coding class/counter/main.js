import  {calculateBMI} from "./calculatebmi.js"
import {returnBMI} from "./returnbmi.js"
 export function main(w,h){
    // calculate bmi 
    var bmi= calculateBMI(w,h);
    // calculate result of bmi
    var result = returnBMI (bmi);
    return result;
 }