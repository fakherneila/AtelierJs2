function mySave() {
    // Récupère le texte saisi dans le textarea d'entrée
    const inputText = document.getElementById("input").value;

    // Sauvegarde dans localStorage avec la clé "savedText"
    localStorage.setItem("savedText", inputText);

    // Message de confirmation (optionnel)
    alert("Texte sauvegardé avec succès !");
    
    // Optionnel : vide le champ d'entrée après sauvegarde
    document.getElementById("input").value = "";
}

function myLoad() {
    // Récupère le texte sauvegardé dans localStorage
    const savedText = localStorage.getItem("savedText");

    // Affiche le texte dans le textarea de sortie
    const outputTextarea = document.getElementById("output");

    if (savedText !== null) {
        outputTextarea.value = savedText;
    } else {
        outputTextarea.value = "";
        outputTextarea.placeholder = "Aucun texte sauvegardé.";
    }
}