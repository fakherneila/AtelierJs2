// On pointe sur l'élément de message
const espaceMessage = document.getElementById("message");
// On pointe sur l'élément de bouton
const bouton = document.getElementById("bouton");
// On pointe sur l'élément de champ de saisie de l'âge
const ageInput = document.getElementById("age");
// On pointe sur l'élément de la checkbox de contrôle parental
const parentalInput = document.getElementById("parental");

// Variables globales
let age;
let isControlParentalActive;
let ageMajorite = 18;

// Cette fonction affichera le message de validation
function valider() {
    espaceMessage.innerHTML = `
        <p style="color: green; font-weight: bold;">Accès autorisé !</p>
        <img src="yes.jpg" alt="Accès autorisé" width="100">
    `;
}

// Cette fonction affichera un message d'erreur
function refuser() {
    espaceMessage.innerHTML = `
        <p style="color: red; font-weight: bold;">Accès refusé !</p>
        <img src="no.gif" alt="Accès refusé" width="100">
    `;
}

function onConfirm() {
    // On récupère la saisie de l'âge et on transforme le texte en nombre entier
    const saisie = ageInput.value.trim();
    age = parseInt(saisie);

    // On récupère la valeur du checkbox de contrôle parental
    isControlParentalActive = parentalInput.checked;

    // Vérification de la saisie
    if (isNaN(age) || age < 0 || saisie === "") {
        alert("Veuillez entrer un âge valide !");
        return;
    }

    // ======= Logique de contrôle d'accès =======
    if (isControlParentalActive) {
        // Si contrôle parental activé → accès refusé quel que soit l'âge
        refuser();
    } else if (age >= ageMajorite) {
        // Âge >= 18 et pas de contrôle parental → accès autorisé
        valider();
    } else {
        // Âge < 18 → accès refusé
        refuser();
    }

    // On vide le champ de saisie
    ageInput.value = "";
}

// On écoute l'action de click sur le bouton et on appelle la fonction onConfirm
bouton.addEventListener('click', onConfirm);