// TP3 - Partie B : La liste de tâches

// Etape 6 : Accueillir l'utilisateur

const bienvenue = document.querySelector("#bienvenue");

const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
    window.location.href = "login.html";
} else {
    bienvenue.textContent = `Bienvenue, ${username} !`;
}


// Etape 7 : Charger les tâches avec fetch

const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");

let taches = [];
let filtreActuel = "toutes";

async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");

        if (!reponse.ok) {
            throw new Error("Erreur de chargement");
        }

        taches = await reponse.json();

        afficherTaches();

    } catch (erreur) {
        message.textContent = "Impossible de charger les tâches.";
        message.classList.add("erreur");

    } finally {
        chargement.hidden = true;
    }
}


// Etape 8 : Afficher les tâches

function afficherTaches() {
    liste.innerHTML = "";

    let tachesFiltrees = taches;

    if (filtreActuel === "afaire") {
        tachesFiltrees = taches.filter(tache => !tache.terminee);

    } else if (filtreActuel === "terminees") {
        tachesFiltrees = taches.filter(tache => tache.terminee);
    }

    tachesFiltrees.forEach(tache => {
        const li = document.createElement("li");

        const caseACocher = document.createElement("input");
        caseACocher.type = "checkbox";
        caseACocher.checked = tache.terminee;
        caseACocher.dataset.index = taches.indexOf(tache);

        const span = document.createElement("span");
        span.textContent = tache.texte;

        if (tache.terminee) {
            li.classList.add("terminee");
        }

        li.appendChild(caseACocher);
        li.appendChild(span);
        liste.appendChild(li);
    });

    afficherCompteur();
}


// Etape 9 : Ajouter une tâche

const formTache = document.querySelector("#form-tache");
const nouvelleTache = document.querySelector("#nouvelle-tache");

let minuterie;

formTache.addEventListener("submit", (e) => {
    e.preventDefault();

    const texte = nouvelleTache.value.trim();

    if (texte === "") {
        return;
    }

    clearTimeout(minuterie);

    const existe = taches.find(tache =>
        tache.texte.toUpperCase() === texte.toUpperCase()
    );

    if (existe) {
        message.textContent = "Cette tâche existe déjà.";
        message.classList.add("erreur");
        return;
    }

    taches.push({
        texte: texte,
        terminee: false
    });

    nouvelleTache.value = "";

    afficherTaches();

    message.classList.remove("erreur");
    message.textContent = "Tâche ajoutée ✔";

    minuterie = setTimeout(() => {
        message.textContent = "";
    }, 2000);
});


// Etape 10 : Cocher une tâche

liste.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const index = e.target.dataset.index;

        taches[index].terminee = e.target.checked;

        afficherTaches();
    }
});


// Etape 11 : Compter les tâches terminées

function afficherCompteur() {
    const nbTerminees = taches.reduce((total, tache) => {
        return total + (tache.terminee ? 1 : 0);
    }, 0);

    compteur.textContent =
        `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}


// Etape 12 : Filtrer les tâches

const filtres = document.querySelectorAll(".filtre");

filtres.forEach(bouton => {
    bouton.addEventListener("click", () => {
        filtreActuel = bouton.dataset.filtre;

        filtres.forEach(b => {
            b.classList.remove("actif");
        });

        bouton.classList.add("actif");

        afficherTaches();
    });
});


// Bonus 1 : Supprimer les tâches terminées

const boutonSupprimer = document.createElement("button");

boutonSupprimer.textContent = "Supprimer les tâches terminées";
boutonSupprimer.type = "button";

liste.after(boutonSupprimer);

boutonSupprimer.addEventListener("click", () => {
    taches = taches.filter(tache => !tache.terminee);

    afficherTaches();
});


// Bonus 2 : Déconnexion

const deconnexion = document.querySelector('a[href="login.html"]');

if (deconnexion) {
    deconnexion.addEventListener("click", (e) => {
        e.preventDefault();

        bienvenue.textContent = `À bientôt, ${username} !`;

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    });
}


// Lancer le chargement des tâches

chargerTaches();