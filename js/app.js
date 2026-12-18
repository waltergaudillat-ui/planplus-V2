console.log("Plan+ 2 démarre !");


/* ===========================
      INITIALISATION
=========================== */

document.addEventListener("DOMContentLoaded", initialiserApp);


function initialiserApp() {

    console.log("Application initialisée.");


    /* ===========================
          PAGE CYCLE
    =========================== */

    if (document.getElementById("btnCycle")) {

        if (typeof initialiserCycle === "function") {
            initialiserCycle();
        }

        return;
    }


    /* ===========================
          ANCIENNES PAGES
    =========================== */

    if (typeof initialiserBudget === "function") {
        initialiserBudget();
    }

    if (typeof initialiserCharges === "function") {
        initialiserCharges();
    }

    if (typeof initialiserObjectif === "function") {
        initialiserObjectif();
    }


    /* ===========================
          DÉPENSE
    =========================== */

    if (typeof initialiserDepense === "function") {
        initialiserDepense();
    }


    /* ===========================
          ACCUEIL
    =========================== */

    if (typeof afficherBudgetAccueil === "function") {
        afficherBudgetAccueil();
    }


    /* ===========================
          HISTORIQUE
    =========================== */

    if (typeof afficherHistorique === "function") {
        afficherHistorique();
    }


    /* ===========================
          MODIFICATION DÉPENSE
    =========================== */

    if (typeof chargerDepenseEnModification === "function") {
        chargerDepenseEnModification();
    }

}









