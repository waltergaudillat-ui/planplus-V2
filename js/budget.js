/* ===========================
        BUDGET
=========================== */

function initialiserBudget(){

    const champ = document.getElementById("budgetMensuel");

    if(!champ) return;

    const budget = chargerBudget();

    if(budget){
        champ.value = budget;
    }

    document
        .getElementById("btnBudget")
        .addEventListener("click", enregistrerBudget);

}


function enregistrerBudget(){

    const champ = document.getElementById("budgetMensuel");

    sauvegarderBudget(champ.value);

    ouvrirPopup(
        "Budget enregistré",
        "Votre budget disponible a bien été enregistré."
    );

}


/* ===========================
        CHARGES
=========================== */

function initialiserCharges(){

    const champ = document.getElementById("chargesFixes");

    if(!champ) return;

    const charges = chargerCharges();

    if(charges){
        champ.value = charges;
    }

    document
        .getElementById("btnCharges")
        .addEventListener("click", enregistrerCharges);

}


function enregistrerCharges(){

    const champ = document.getElementById("chargesFixes");

    sauvegarderCharges(champ.value);

    ouvrirPopup(
        "Charges enregistrées",
        "Vos charges prévues ont bien été enregistrées."
    );

}


/* ===========================
        OBJECTIF
=========================== */

function initialiserObjectif(){

    const champ = document.getElementById("objectifMensuel");

    if(!champ) return;

    const objectif = chargerObjectif();

    if(objectif){
        champ.value = objectif;
    }

    document
        .getElementById("btnObjectif")
        .addEventListener("click", enregistrerObjectif);

}


function enregistrerObjectif(){

    const champ = document.getElementById("objectifMensuel");

    sauvegarderObjectif(champ.value);

    ouvrirPopup(
        "Objectif enregistré",
        "Votre objectif d'épargne a bien été enregistré."
    );

}


/* ===========================
        PROCHAINE PAIE
=========================== */

function initialiserProchainePaie(){

    const champ = document.getElementById("prochainePaie");

    if(!champ) return;

    const date = chargerProchainePaie();

    if(date){
        champ.value = date;
    }

    const bouton = document.getElementById("btnProchainePaie");

    if(bouton){

        bouton.addEventListener(
            "click",
            enregistrerProchainePaie
        );

    }

}


function enregistrerProchainePaie(){

    const champ = document.getElementById("prochainePaie");

    sauvegarderProchainePaie(champ.value);

    ouvrirPopup(
        "Date enregistrée",
        "La date de votre prochaine paie a bien été enregistrée."
    );

}


/* ===========================
        CALCUL DES JOURS
=========================== */

function calculerJoursRestants(){

    const datePaie = chargerProchainePaie();

    if(!datePaie){
        return 1;
    }

    const aujourdHui = new Date();

    aujourdHui.setHours(0, 0, 0, 0);

    const prochainePaie = new Date(datePaie);

    prochainePaie.setHours(0, 0, 0, 0);

    const difference =
        prochainePaie - aujourdHui;

    const jours =
        Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );

    return Math.max(jours, 1);

}


/* ===========================
        ACCUEIL
=========================== */

function afficherBudgetAccueil(){

    const zoneBudget =
        document.getElementById("budgetJour");

    const zoneDepenses =
        document.getElementById("depensesCycle");

    const zoneRestant =
        document.getElementById("budgetRestant");


    const budget =
        parseFloat(chargerBudget());


    if(!budget) return;


    const depenses =
        chargerDepenses();


    const totalDepenses =
        depenses.reduce(
            (total, depense) =>
                total + depense.montant,
            0
        );


    const charges =
        parseFloat(chargerCharges()) || 0;


    const objectif =
        parseFloat(chargerObjectif()) || 0;


    const decouvert =
        parseFloat(chargerDecouvert()) || 0;


    /*
        Capacité restante avant d'atteindre
        la limite de découvert.
    */

    const budgetRestant =
        budget
        + decouvert
        - charges
        - objectif
        - totalDepenses;


    const joursRestants =
        calculerJoursRestants();


    const budgetJour =
        budgetRestant / joursRestants;


    if(zoneBudget){

        zoneBudget.textContent =
            budgetJour.toFixed(2) + " €";

    }


    if(zoneDepenses){

        zoneDepenses.textContent =
            totalDepenses.toFixed(2) + " €";

    }


    if(zoneRestant){

        zoneRestant.textContent =
            budgetRestant.toFixed(2) + " €";

    }

}


/* ===========================
        CYCLE
=========================== */

function initialiserCycle(){

    const budget =
        document.getElementById("budgetMensuel");


    if(!budget) return;


    budget.value =
        chargerBudget() || "";


    document.getElementById("prochainePaie").value =
        chargerProchainePaie() || "";


    document.getElementById("chargesFixes").value =
        chargerCharges() || "";


    document.getElementById("objectifMensuel").value =
        chargerObjectif() || "";


    document.getElementById("decouvertAutorise").value =
        chargerDecouvert() || "";


    const bouton =
        document.getElementById("btnCycle");


    if(bouton){

        bouton.addEventListener(
            "click",
            enregistrerCycle
        );

    }

}


function enregistrerCycle(){

    sauvegarderBudget(
        document.getElementById("budgetMensuel").value
    );


    sauvegarderProchainePaie(
        document.getElementById("prochainePaie").value
    );


    sauvegarderCharges(
        document.getElementById("chargesFixes").value
    );


    sauvegarderObjectif(
        document.getElementById("objectifMensuel").value
    );


    sauvegarderDecouvert(
        document.getElementById("decouvertAutorise").value
    );


    ouvrirPopup(
        "Cycle enregistré",
        "Les informations de votre cycle ont bien été enregistrées."
    );

}

    
