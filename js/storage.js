/* ===========================
        PARAMÈTRES
=========================== */

const CLE_BUDGET = "planplus_budget";
const CLE_CHARGES = "planplus_charges";

const CLE_OBJECTIF = "planplus_objectif";
const CLE_PROCHAINE_PAIE = "planplus_prochaine_paie";
const CLE_DECOUVERT = "planplus_decouvert";
const CLE_DEPENSES = "planplus_depenses";
const CLE_DEPENSE_EN_COURS = "planplus_depense_en_cours";


function sauvegarderBudget(budget){

    localStorage.setItem(CLE_BUDGET, budget);

}

function chargerBudget(){

    return localStorage.getItem(CLE_BUDGET);

}

function sauvegarderProchainePaie(date) {

    localStorage.setItem(CLE_PROCHAINE_PAIE, date);

}


/* ===========================
        DÉPENSES
=========================== */



function chargerDepenses(){

    const depenses = localStorage.getItem(CLE_DEPENSES);

    return depenses ? JSON.parse(depenses) : [];

}

function sauvegarderDepenses(depenses){

    localStorage.setItem(
        CLE_DEPENSES,
        JSON.stringify(depenses)
    );

}
function sauvegarderDepenseEnCours(id){

    localStorage.setItem(CLE_DEPENSE_EN_COURS, id);

}

function chargerDepenseEnCours(){

    return localStorage.getItem(CLE_DEPENSE_EN_COURS);

}

function supprimerDepenseEnCours(){

    localStorage.removeItem(CLE_DEPENSE_EN_COURS);

}
function sauvegarderCharges(charges){

    localStorage.setItem(CLE_CHARGES, charges);

}

function chargerCharges(){

    return localStorage.getItem(CLE_CHARGES);

}


function sauvegarderObjectif(objectif){

    localStorage.setItem(CLE_OBJECTIF, objectif);

}

function chargerObjectif(){

    return localStorage.getItem(CLE_OBJECTIF);

}
function chargerProchainePaie() { 

    return localStorage.getItem(CLE_PROCHAINE_PAIE) || ""; 

}


function sauvegarderDecouvert(decouvert) {

    localStorage.setItem(CLE_DECOUVERT, decouvert);

}


function chargerDecouvert() {

    return localStorage.getItem(CLE_DECOUVERT);

}


function recupererDonnees(){ 

    return { 

        budget: chargerBudget(), 
        charges: chargerCharges(), 
        objectif: chargerObjectif(), 
        decouvert: chargerDecouvert(),
        depenses: chargerDepenses() 

    }; 

}
function restaurerDonnees(donnees){

    sauvegarderBudget(donnees.budget);
    sauvegarderCharges(donnees.charges);
    sauvegarderObjectif(donnees.objectif);
    sauvegarderDecouvert(donnees.decouvert);
    sauvegarderDepenses(donnees.depenses);

}