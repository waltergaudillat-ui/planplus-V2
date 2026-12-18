let actionPopup = null;

function ouvrirPopup(titre, message, action = null) {

    document.getElementById("popupTitre").textContent = titre;
    document.getElementById("popupMessage").textContent = message;

    const btnAnnuler = document.getElementById("popupAnnuler");
    const btnValider = document.getElementById("popupValider");

    actionPopup = action;

    if (action) {

        btnAnnuler.style.display = "inline-block";

        btnValider.onclick = function () {

    const action = actionPopup;

    fermerPopup();

    if (action) {
        action();
    }

};

    } else {

        btnAnnuler.style.display = "none";

        btnValider.onclick = fermerPopup;

    }

    btnAnnuler.onclick = fermerPopup;

    document.getElementById("popupOverlay").classList.remove("cache");

}

function fermerPopup() {

    document.getElementById("popupOverlay").classList.add("cache");

    actionPopup = null;

}