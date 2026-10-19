 export function returnBMI(bm){
 if (bm<18.5){
        return "Underweight";
    }
    else if (bm>=18.5 && bm<=24.9){
        return "Normal weight";
    }
    else if (bm>=25 && bm<=29.9){
        return "Overweight";
    }
    else if(bm>30 && bm<=34.9){
        return "Obesity class I";
    }
    else if(bm>35 && bm<=39.9){
        return "Obesity class II";
    }
    else if(bm>=40.0){
        return "Obesity class III";
    }
}