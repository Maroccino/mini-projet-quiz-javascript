let taches = []; // Tableau global pour stocker les tâches



// Fonction pour afficher toutes les tâches dans l'interface

function afficherTaches() {
    const liste = document.getElementById('liste');// Récupère l'élément <ul> du DOM
    liste.innerHTML = ''; // Efface le contenu actuel de la liste
    taches.forEach((texte,index) => {  // Parcours chaque tâche du tableau
                const li = document.createElement('li');         // Crée un élément <li> pour la tâche

                li.textContent = texte; // Définit le texte de la tâche
                const  btnSupprimer = document.createElement('button'); // Crée un bouton de suppression
                btnSupprimer.textContent = 'Supprimer';       // Définit le texte du bouton
                btnSupprimer.onclick = () => supprimerTache(index); // Ajoute un gestionnaire d'événement pour supprimer la tâche
              
                li.appendChild(btnSupprimer); // Ajoute le bouton de suppression à l'élément <li>
                liste.appendChild(li); // Ajoute l'élément <li> à la liste dans le DOM
            })

}   

function ajouterTache() {
    // Récupérer la valeur de l'input

    const tacheInput = document.getElementById('tache');
    const tache = tacheInput.value.trim();  // Nettoie la valeur

    // Vérifier si l'input n'est pas vide
    if (tache !== '') {     // Validation : la tâche ne doit pas être vide

        // Créer un nouvel élément de liste
        taches.push(tache);     
        enregistrerTaches();    // Sauvegarde dans le localStorage
        afficherTaches();// Met à jour l'affichage
        tacheInput.value = ''; // Effacer l'input après l'ajout
    }
    else {
        alert("Veuillez entrer une tâche valide.");     // Alerte si l'input est vide
    }
}
function supprimerTache(index) {

    taches.splice(index, 1);     // Supprime 1 élément à la position index
    enregistrerTaches(); // Sauvegarde dans le localStorage
    afficherTaches(); // Met à jour l'affichage 
}
function enregistrerTaches() {
    localStorage.setItem('taches', JSON.stringify (taches)); // Convertit le tableau en JSON et le stocke
}
function chargerTaches() { // Charge les tâches depuis le localStorage au démarrage

    const tachesEnregistrees = localStorage.getItem('taches');
    if (tachesEnregistrees) {
        taches = JSON.parse(tachesEnregistrees);// Convertit le JSON en tableau
        afficherTaches();
    }
}
chargerTaches();
// Appelle la fonction pour charger les tâches au démarrage de l'application