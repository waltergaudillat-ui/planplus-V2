function nouveauCycle() {

    ouvrirPopup(
        "Nouveau cycle",
        "Toutes les données du cycle actuel seront supprimées.\n\nContinuer ?",
        reinitialiserCycle
    );

}

function reinitialiserCycle() {

    localStorage.removeItem(CLE_BUDGET);
    localStorage.removeItem(CLE_CHARGES);
    localStorage.removeItem(CLE_OBJECTIF);
    localStorage.removeItem(CLE_DEPENSES);
    localStorage.removeItem(CLE_DEPENSE_EN_COURS);

    window.location.href = "../index.html";

}