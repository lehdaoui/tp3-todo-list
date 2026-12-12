// TP3 - Partie A : La page de connexion

// Etape 1 : Préparer le script

const formulaire = document.querySelector("#formulaire");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

const longueurValide = password => password.length >= 8;


// Etape 2 : Valider le mot de passe en direct

password.addEventListener("input", () => {
    if (!longueurValide(password.value)) {
        erreurPassword.textContent =
            "Le mot de passe doit contenir au moins 8 caractères.";
    } else {
        erreurPassword.textContent = "";
    }
});


// Etape 3 : Vérifier la saisie avec throw

function verifierSaisie(username, password) {
    if (username.trim() === "" || password.trim() === "") {
        throw new Error("Veuillez remplir tous les champs.");
    }

    if (!longueurValide(password)) {
        throw new Error(
            "Le mot de passe doit contenir au moins 8 caractères."
        );
    }
}


// Bonus 3 : Fonction attendre(ms)

function attendre(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}


// Etape 4 : Simuler le serveur avec une Promise

async function verifierConnexion(username, password) {
    await attendre(1500);

    if (password === MOT_DE_PASSE) {
        return username;
    } else {
        throw new Error(
            "Nom d'utilisateur ou mot de passe incorrect."
        );
    }
}


// Etape 5 : Se connecter avec async / await

formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();

    message.textContent = "";

    try {
        verifierSaisie(username.value, password.value);

        bouton.disabled = true;
        bouton.textContent = "Connexion...";

        await verifierConnexion(username.value, password.value);

        window.location.href =
            `todo.html?username=${encodeURIComponent(username.value.trim())}`;

    } catch (erreur) {
        message.textContent = erreur.message;

    } finally {
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});