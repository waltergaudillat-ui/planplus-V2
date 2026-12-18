function initialiserDepense(){

    const bouton = document.getElementById("btnDepense");

    if(!bouton) return;

    bouton.addEventListener("click", enregistrerDepense);

}

function enregistrerDepense(){

    const depense = {
        id: Date.now(),

        montant: parseFloat(document.getElementById("montant").value),

        categorie: document.getElementById("categorie").value,

        date: document.getElementById("date").value,

        commentaire: document.getElementById("commentaire").value

    };

    const depenses = chargerDepenses();

const idModification = Number(chargerDepenseEnCours());

if(idModification){

    const index = depenses.findIndex(d => d.id === idModification);

    depense.id = idModification;

    depenses[index] = depense;

    supprimerDepenseEnCours();

}else{

    depense.id = Date.now();

    depenses.push(depense);

}

sauvegarderDepenses(depenses);
afficherBudgetAccueil();
    ouvrirPopup(
    "Information",
    "Dépense enregistrée."
);
    document.getElementById("montant").value = "";
document.getElementById("categorie").selectedIndex = 0;
document.getElementById("date").valueAsDate = new Date();
document.getElementById("commentaire").value = "";

document.getElementById("montant").focus();
document.getElementById("titreDepense").textContent = "Nouvelle dépense";
document.getElementById("texteBoutonDepense").textContent = "Enregistrer";

}
function supprimerDepense(id){

    let depenses = chargerDepenses();

    depenses = depenses.filter(depense => depense.id !== id);

    sauvegarderDepenses(depenses);

    afficherHistorique();

    afficherBudgetAccueil();

}
function modifierDepense(id){

    sauvegarderDepenseEnCours(id);

    window.location.href = "depense.html";

}
function chargerDepenseEnModification(){

    const id = Number(chargerDepenseEnCours());

    if(!id) return;

    const depenses = chargerDepenses();

    const depense = depenses.find(d => d.id === id);

    if(!depense) return;
    document.getElementById("titreDepense").textContent = "Modifier une dépense";
document.getElementById("texteBoutonDepense").textContent = "Enregistrer les modifications";

    document.getElementById("montant").value = depense.montant;
    document.getElementById("categorie").value = depense.categorie;
    document.getElementById("date").value = depense.date;
    document.getElementById("commentaire").value = depense.commentaire;

}
function nouvelleDepense(){

    supprimerDepenseEnCours();

    window.location.href = "pages/depense.html";

}
function afficherHistorique(){

    const liste = document.getElementById("listeDepenses");

    if(!liste) return;

    const depenses = chargerDepenses();
    depenses.sort((a, b) => new Date(b.date) - new Date(a.date));

    liste.innerHTML = "";

    depenses.forEach(depense => {

        liste.innerHTML += `
            <div class="depense" onclick="modifierDepense(${depense.id})">

                <div class="ligne-haut">

                    <span class="categorie">${depense.categorie}</span>

                    <span class="montant">${depense.montant.toFixed(2)} €</span>

                </div>

                <div class="date">
                    ${depense.date}
                </div>

                <div class="commentaire">
                    ${depense.commentaire}
                </div>
                <button
    class="btn-supprimer"
    onclick="supprimerDepense(${depense.id})">

    🗑️ Supprimer

</button>

            </div>
        `;

    });

}
