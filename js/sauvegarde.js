function exporterDonnees(){

    const donnees = recupererDonnees();

    const contenu = JSON.stringify(donnees, null, 2);

    const blob = new Blob(
        [contenu],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const lien = document.createElement("a");

    lien.href = url;
    lien.download = "planplus-sauvegarde.json";

    lien.click();

    URL.revokeObjectURL(url);

}
function importerDonnees(event){

    const fichier = event.target.files[0];

    if(!fichier) return;

    const lecteur = new FileReader();

    lecteur.onload = function(e){

        try{

            const donnees = JSON.parse(e.target.result);

            restaurerDonnees(donnees);

            ouvrirPopup(
    "Information",
    "Sauvegarde restaurée avec succès."
);

            window.location.href = "../index.html";

        }catch(erreur){

            ouvrirPopup(
    "Erreur",
    "Le fichier de sauvegarde est invalide."
);

        }

    };

    lecteur.readAsText(fichier);

}