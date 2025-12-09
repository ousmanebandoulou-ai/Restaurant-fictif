# Restaurant-fictif
Atelier de création de sites pour des restaurants

---

# Page d'Atterrissage - Boutique en Ligne

## 📋 Description du Projet

Page d'atterrissage responsive pour une boutique en ligne moderne. Cette page comprend un en-tête avec menu de navigation, une section hero, une section produits avec au moins 4 fiches produits, et un pied de page complet.

## 📁 Structure des Fichiers

```
Restaurant-fictif/
├── index.html          # Structure HTML de la page d'atterrissage
├── styles.css          # Fichier CSS externe avec tous les styles
├── script.js           # JavaScript pour les fonctionnalités interactives
└── README.md           # Documentation du projet
```

## ✨ Fonctionnalités Implémentées

### ✅ Structure HTML
- **En-tête (Header)** : Logo, menu de navigation avec liens vers les sections, icône de panier
- **Section Hero** : Bannière d'accueil avec titre, description et bouton d'appel à l'action
- **Section Produits** : Grille responsive avec 6 fiches produits (minimum 4 requis)
- **Pied de page (Footer)** : 4 colonnes d'informations (À propos, Liens rapides, Contact, Réseaux sociaux)

### ✅ CSS Styling
- Design moderne avec gradients et animations
- Variables CSS pour faciliter la maintenance
- Styles cohérents et professionnels
- Transitions et effets hover sur tous les éléments interactifs

### ✅ Menu de Navigation
- Menu responsive avec hamburger sur mobile
- Liens vers toutes les sections de la page
- Animation du menu hamburger
- Fermeture automatique au scroll

### ✅ Section Produits
- **6 fiches produits** (dépassant l'exigence de 4)
- Chaque fiche contient :
  - Image du produit (placeholder)
  - Nom du produit
  - Description brève
  - Prix
  - Bouton "Acheter maintenant"
- Grille responsive qui s'adapte automatiquement
- Animations au scroll (Intersection Observer)

### ✅ Design Responsive
- **Media queries** pour 3 breakpoints :
  - Desktop (> 768px) : Affichage complet
  - Tablette (≤ 768px) : Menu hamburger, grille adaptée
  - Mobile (≤ 480px) : Layout optimisé pour petits écrans
- Testé et optimisé pour différentes tailles d'écran

### ✅ Framework CSS - Bootstrap 5.3.2
- **Bootstrap intégré** via CDN pour améliorer la réactivité
- Utilisation des classes Bootstrap pour la grille (row, col-*)
- Classes utilitaires Bootstrap (btn, container, etc.)
- Compatibilité avec le CSS personnalisé

### ✅ JavaScript Interactif
- Gestion du menu mobile
- Compteur de panier fonctionnel
- Animations au scroll
- Scroll smooth vers les sections
- Feedback visuel lors de l'ajout au panier

## 🎨 Choix de Conception

### Palette de Couleurs
- **Couleur primaire** : `#667eea` (Bleu-violet)
- **Couleur secondaire** : `#764ba2` (Violet)
- **Fond clair** : `#f8f9fa`
- **Texte** : `#333` (gris foncé)
- **Footer** : `#2c3e50` (bleu-gris foncé)

### Typographie
- Police principale : `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`
- Hiérarchie claire avec différentes tailles de police
- Poids de police variés pour l'emphase

### Layout
- **Container max-width** : 1200px pour une lecture optimale
- **Grille CSS Grid** pour les produits (avec fallback Bootstrap)
- **Flexbox** pour l'alignement des éléments
- **Sticky header** pour un accès permanent à la navigation

### Animations
- **fadeInUp** : Animation d'apparition pour le hero
- **Intersection Observer** : Animation des cartes produits au scroll
- **Transitions** : Effets hover sur tous les éléments interactifs
- **Pulse** : Animation du compteur de panier

### Accessibilité
- Attributs `aria-label` sur les icônes sociales
- Navigation au clavier fonctionnelle
- Contraste de couleurs respecté
- Structure sémantique HTML5

## 📱 Responsive Design

### Breakpoints
1. **Desktop** (≥ 1200px) : Layout complet avec 3 colonnes de produits
2. **Tablette** (768px - 1199px) : 2 colonnes de produits, menu hamburger
3. **Mobile** (≤ 768px) : 1 colonne de produits, menu déroulant
4. **Petit mobile** (≤ 480px) : Layout optimisé, textes réduits

### Adaptations Mobile
- Menu hamburger avec animation
- Grille produits en une colonne
- Textes et espacements réduits
- Footer en colonnes empilées
- Images optimisées

## 🚀 Utilisation

1. Ouvrir `index.html` dans un navigateur web moderne
2. La page se charge automatiquement avec toutes les fonctionnalités
3. Tester la responsivité en redimensionnant la fenêtre du navigateur

### Navigation
- Cliquer sur les liens du menu pour naviguer vers les sections
- Utiliser le bouton hamburger sur mobile pour ouvrir/fermer le menu
- Cliquer sur "Acheter maintenant" pour ajouter un produit au panier

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec variables CSS, Grid, Flexbox
- **JavaScript (ES6+)** : Fonctionnalités interactives
- **Bootstrap 5.3.2** : Framework CSS pour la réactivité
- **Intersection Observer API** : Animations au scroll

## 📝 Commentaires dans le Code

Tous les fichiers contiennent des commentaires détaillés :
- **HTML** : Commentaires pour chaque section principale
- **CSS** : Commentaires organisés par sections avec séparateurs
- **JavaScript** : Documentation JSDoc pour les fonctions principales

## ✨ Points Forts

1. ✅ **Code propre et bien commenté**
2. ✅ **Séparation des préoccupations** (HTML/CSS/JS)
3. ✅ **Responsive design complet** avec media queries
4. ✅ **Bootstrap intégré** pour améliorer la réactivité
5. ✅ **Animations fluides** et professionnelles
6. ✅ **Accessibilité** prise en compte
7. ✅ **Performance optimisée** avec animations CSS
8. ✅ **6 produits** au lieu de 4 (dépassement des attentes)

## 📸 Captures d'Écran Recommandées

Pour documenter le projet, prendre des captures d'écran :
1. **Desktop** : Page complète sur un écran large (1920x1080)
2. **Tablette** : Vue sur tablette (768px de largeur)
3. **Mobile** : Vue sur mobile (375px de largeur)
4. **Menu mobile** : Menu hamburger ouvert

## 🔄 Améliorations Futures Possibles

- Intégration d'un vrai système de panier avec localStorage
- Formulaire de contact fonctionnel
- Carousel pour les produits
- Filtres de recherche de produits
- Mode sombre/clair
- Intégration avec une API backend

## 👨‍💻 Développeur

Projet développé dans le cadre d'un atelier de création de sites web.

---

**Date de création** : 2024  
**Dernière mise à jour** : 2024
