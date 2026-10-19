import {showTotal} from "./total.js";
var shoes = [85000, 120000, 75000, 95000, 100000, 65000];

var total = document.getElementById("total");

var remove1 = document.getElementById("remove1");
var remove2 = document.getElementById("remove2");
var remove3 = document.getElementById("remove3");
var remove4 = document.getElementById("remove4");
var remove5 = document.getElementById("remove5");
var remove6 = document.getElementById("remove6");





if (remove1) {

    remove1.addEventListener("click", function() {

        shoes[0] = 0;

        document.getElementById("cart1").style.display = "none";

        showTotal(shoes, total);

    });

}


if (remove2) {

    remove2.addEventListener("click", function() {

        shoes[1] = 0;

        document.getElementById("cart2").style.display = "none";

        showTotal(shoes, total);

    });

}


if (remove3) {

    remove3.addEventListener("click", function() {

        shoes[2] = 0;

        document.getElementById("cart3").style.display = "none";

        showTotal(shoes, total);

    });

}


if (remove4) {

    remove4.addEventListener("click", function() {

        shoes[3] = 0;

        document.getElementById("cart4").style.display = "none";

        showTotal(shoes, total);

    });

}


if (remove5) {

    remove5.addEventListener("click", function() {

        shoes[4] = 0;

        document.getElementById("cart5").style.display = "none";

        showTotal(shoes, total);

    });

}


if (remove6) {

    remove6.addEventListener("click", function() {

        shoes[5] = 0;

        document.getElementById("cart6").style.display = "none";

        showTotal(shoes, total);

    });

}


var order = document.getElementById("order");

if (order) {

    order.addEventListener("click", function() {

        var name = document.getElementById("name").value;

        var message = document.getElementById("message");

        if (name == "") {

            message.innerHTML = "Please enter your name.";

        } else {

            message.innerHTML = "Order placed successfully!";

        }

    });

}