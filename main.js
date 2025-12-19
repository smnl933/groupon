// 1️⃣ Récupérer le conteneur
const container = document.getElementById("categorieContainer");

// 2️⃣ Créer le bouton
const btn = document.createElement("button");
btn.textContent = "Catégories";
btn.className = "categorie-btn";
container.className = "categorie-container";
container.appendChild(btn);

// 3️⃣ Créer le menu
const menu = document.createElement("div");
menu.className = "categorie-menu";
container.appendChild(menu);

// 4️⃣ Ajouter les sections au menu
const sections = ["Shopping", "Hotels et Voyage", "Code Promo", "Billetterie", "National"];
sections.forEach(section => {
    const item = document.createElement("div");
    item.textContent = section;

    // action au clic
    item.addEventListener("click", () => alert("Vous avez choisi : " + section));

    menu.appendChild(item);
});

// 5️⃣ Afficher/masquer le menu au clic sur le bouton
btn.addEventListener("click", () => {
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
});

// 6️⃣ Fermer le menu si on clique en dehors
window.addEventListener("click", (e) => {
    if (!container.contains(e.target)) {
        menu.style.display = "none";
    }
});


