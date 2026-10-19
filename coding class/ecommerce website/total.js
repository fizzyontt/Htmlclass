
export function showTotal(pen, total) {

    var sum = 0;

    for (var i = 0; i < pen.length; i++) {
        sum = sum + pen[i];
    }

    if (total) {
        total.innerHTML = sum;
    }
}