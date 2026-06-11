const form  = document.getElementById("monForm");
const tbody = document.getElementById("tbody");

// ── charge les étudiants au démarrage ──
window.addEventListener("load", function() {
    fetch("http://localhost:3000/etudiants")
        .then(r => r.json())
        .then(etudiants => {
            etudiants.forEach(e => {
                ajouterLigne(e.nom, e.email, e.filiere, e.note, e.id);
            });
        });
});

// ── soumettre le formulaire → envoie au serveur ──
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom     = document.getElementById("nom").value.trim();
    const email   = document.getElementById("email").value.trim();
    const filiere = document.getElementById("filiere").value;
    const note    = parseFloat(document.getElementById("note").value);

    if (!nom || !email || !note) {
        alert("Remplis tous les champs !");
        return;
    }

    fetch("http://localhost:3000/etudiants", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ nom, email, filiere, note })
    })
    .then(r => r.json())
    .then(etudiant => {
        ajouterLigne(etudiant.nom, etudiant.email, etudiant.filiere, etudiant.note, etudiant.id);
        form.reset();
    });
});

// ── ajoute une ligne dans le tableau ──
function ajouterLigne(nom, email, filiere, note, id) {
    const ligne = document.createElement("tr");
    ligne.setAttribute("data-id", id);

    ligne.innerHTML = `
        <td>${nom}</td>
        <td>${email}</td>
        <td>${filiere}</td>
        <td>${note}</td>
        <td><button onclick="supprimerLigne(this, ${id})">Supprimer</button></td>
    `;

    tbody.appendChild(ligne);
}

// ── supprime une ligne ──
function supprimerLigne(bouton, id) {
    fetch("http://localhost:3000/etudiants/" + id, {
        method: "DELETE"
    })
    .then(() => {
        const ligne = bouton.parentElement.parentElement;
        ligne.remove();
    });
}