
function showHxContent(id) {
    const div = document.getElementById("title" + id);
    
    
    if (div.style.display === "none" || div.style.display === "") {
        div.style.display = "block";
    } 
    // Sinon, on la cache
    else {
        div.style.display = "none";
    }
}

function hideAllDivs() {
    for (let i = 1; i <= 4; i++) {
        const div = document.getElementById("title" + i);
        if (div) {
            div.style.display = "none";
        }
    }
}
function alertTitle() {
    const input = document.getElementById("title");
    const valeur = input.value.trim();

    if (valeur === "") {
        alert("Veuillez entrer un titre !");
    } else {
        alert("Titre saisi : " + valeur);
        input.value = ""; 
    }
}