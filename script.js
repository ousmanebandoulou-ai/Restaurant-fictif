/**
 * ============================================
 * SCRIPT JAVASCRIPT POUR LA PAGE D'ATTERRISSAGE
 * ============================================
 */

// ============================================
// GESTION DU MENU MOBILE
// ============================================

/**
 * Toggle du menu mobile
 * Affiche/masque le menu de navigation sur les petits écrans
 */
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animation du bouton hamburger
        const spans = menuToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Fermer le menu lors du clic sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// ============================================
// GESTION DU PANIER
// ============================================

/**
 * Compteur de produits dans le panier
 */
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const cartIcon = document.getElementById('cartIcon');

/**
 * Gestion des boutons "Acheter maintenant"
 * Met à jour le compteur du panier et affiche un feedback visuel
 */
const buyButtons = document.querySelectorAll('.buy-now-btn');

buyButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        // Incrémenter le compteur
        cartCount++;
        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
            cartCountElement.style.animation = 'pulse 0.5s ease';
        }

        // Feedback visuel sur le bouton
        const originalText = button.textContent;
        button.textContent = '✓ Ajouté au panier !';
        button.style.background = '#27ae60';
        button.disabled = true;

        // Animation du panier
        if (cartIcon) {
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 300);
        }

        // Restaurer le bouton après 2 secondes
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.disabled = false;
        }, 2000);
    });
});

// Animation pulse pour le compteur
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.3); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// ============================================
// ANIMATION AU SCROLL (INTERSECTION OBSERVER)
// ============================================

/**
 * Observer pour animer les cartes produits lorsqu'elles entrent dans le viewport
 * Améliore l'expérience utilisateur avec des animations fluides
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Ne plus observer cette carte une fois qu'elle est visible
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer toutes les cartes produits
document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});

// ============================================
// SCROLL SMOOTH POUR LES ANCRES
// ============================================

/**
 * Scroll fluide vers les sections lors du clic sur les liens de navigation
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ignorer les ancres vides
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// FERMETURE DU MENU AU SCROLL
// ============================================

/**
 * Fermer le menu mobile lors du scroll pour améliorer l'UX
 */
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    if (navMenu && navMenu.classList.contains('active')) {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Fermer le menu si l'utilisateur scroll vers le bas
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navMenu.classList.remove('active');
            const spans = menuToggle?.querySelectorAll('span');
            if (spans) {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
        lastScrollTop = scrollTop;
    }
});

// ============================================
// INITIALISATION
// ============================================

/**
 * Fonction d'initialisation appelée au chargement de la page
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Page d\'atterrissage chargée avec succès !');
    
    // Vérifier que tous les éléments nécessaires sont présents
    if (!cartCountElement) {
        console.warn('Élément compteur de panier non trouvé');
    }
    
    if (buyButtons.length === 0) {
        console.warn('Aucun bouton "Acheter maintenant" trouvé');
    }
});

