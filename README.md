# Ô Rétro Barbershop — Site web

Site vitrine pour **Ô Rétro Barbershop**, l'un des plus anciens salons de barbier de Sherbrooke (QC).

## Aperçu

- Page unique (single-page), statique et rapide.
- Design rétro/vintage inspiré des barbershops classiques.
- 100% français (Québec), adapté aux mobiles et tablettes.
- Aucune dépendance de build : HTML + CSS + JS purs. Prêt pour **GitHub Pages**.

## Structure

```
.
├── index.html          # Page principale
├── 404.html            # Page d'erreur personnalisée
├── styles.css          # Styles (palette rétro, responsive)
├── script.js           # Navigation mobile, lightbox, animations scroll
├── .nojekyll           # Désactive Jekyll sur GitHub Pages
├── robots.txt          # SEO
└── assets/
    ├── favicon.svg     # Icône (poteau de barbier)
    ├── logo/           # Logos Ô Rétro
    ├── storefront/     # Photos extérieures
    ├── interior/       # Photos intérieures
    ├── gallery/        # Exemples de coupes
    ├── team/           # Photos de l'équipe
    └── promo/          # Visuels promotionnels
```

## Déploiement sur GitHub Pages

1. Poussez le dépôt sur GitHub (branche `main`).
2. Dans **Settings → Pages**, choisir :
   - Source : *Deploy from a branch*
   - Branch : `main` / root (`/`)
3. Le site sera publié à `https://<user>.github.io/<repo>/`.
4. Pour un domaine personnalisé : ajouter un fichier `CNAME` contenant le domaine, puis configurer les DNS.

## Contact

- 📞 **(873) 200-5787**
- 📍 Sherbrooke, QC
- 💈 [Facebook](https://www.facebook.com/profile.php?id=61563991965268)

## Contenu à mettre à jour

Quand les informations seront disponibles :

- Adresse civique complète (section `#visite` dans `index.html`)
- Horaire d'ouverture (bloc `.footer__hours`)
- Prix des services (optionnel — affichés en salon pour l'instant)
- Plus de photos de coupes (ajouter dans `assets/gallery/` puis référencer dans la section `#galerie`)

## Crédits

Photos fournies par Ô Rétro Barbershop (page Facebook officielle).
