// Déclaration des variables globales
let gridSize = 16; // Taille par défaut de la grille (16x16)
const container = document.getElementById('grid-container');

// Fonction pour créer la grille
function createGrid(size) {
    // Vider le conteneur avant de créer une nouvelle grille
    container.innerHTML = '';
    
    // Calculer la taille de chaque cellule
    const cellSize = 960 / size; // 960px divisé par le nombre de cellules
    
    // Créer les cellules de la grille
    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        
        // Définir la taille de la cellule
        cell.style.width = `${cellSize}px`;
        cell.style.height = `${cellSize}px`;
        
        // Ajouter l'événement de click pour changer la couleur
        cell.addEventListener('click', function() {
            // Ajouter la classe pour changer la couleur de fond
            this.classList.add('grid-cell-hover');
        });
        
        // Ajouter la cellule au conteneur
        container.appendChild(cell);
    }
}

// Fonction pour redimensionner la grille
function resizeGrid() {
    let newSize = prompt('Entrez le nombre de carrés par côté (max 100):');
    
    // Convertir la réponse en nombre
    newSize = parseInt(newSize);
    
    // Valider l'entrée utilisateur
    if (isNaN(newSize) || newSize <= 0 || newSize > 100) {
        alert('Veuillez entrer un nombre valide entre 1 et 100.');
        return;
    }
    
    // Mettre à jour la taille de la grille et la recréer
    gridSize = newSize;
    createGrid(gridSize);
}

// Initialiser la grille au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Créer la grille initiale
    createGrid(gridSize);
    
    // Ajouter l'événement au bouton de redimensionnement
    document.getElementById('resize-btn').addEventListener('click', resizeGrid);
});