function start() {
    let n= parseInt(document.getElementById("num").value);
    let output = document.getElementById("output");
    output.innerHTML = n;
    let i = n;
    let interval = setInterval(function() {
        output.innerHTML = i;
        i--;
        if (i < 1) {
            clearInterval(interval);
        }
    }, 1000);
}
