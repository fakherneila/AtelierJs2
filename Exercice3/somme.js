function somme(){
    let x = parseFloat(document.getElementById("x").value) || 0;
    let y = parseFloat(document.getElementById("y").value) || 0;
    let res = x + y;
    document.getElementById("res").value = res;
}