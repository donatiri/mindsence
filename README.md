# Site web Mindsence

Site vitrine statique de **Mindsence** — conseil en ingénierie des dispositifs médicaux.
HTML / CSS / JavaScript pur, aucune dépendance, aucun build, aucun cookie.

- Français : `index.html`
- English : `en/index.html`
- Poids total : ~200 Ko (hors police Google Fonts)

---

## 1. Ce qu'il te reste à compléter

Les passages surlignés en jaune sur le site portent la classe `todo` :
une fois le texte rédigé, remplace le contenu **et** supprime `<span class="todo">…</span>`.

| Où | Quoi | Fichiers |
|---|---|---|
| Section « À propos » | Ton parcours (2 paragraphes) et le nombre d'années d'expérience | `index.html`, `en/index.html` |
| Section « Références » | Le descriptif de la mission Zimmer Biomet | `index.html`, `en/index.html` |
| Portrait | Ta photo en `assets/img/portrait.jpg` (format 4:5, ~800×1000 px) — instructions en commentaire dans le HTML | `index.html`, `en/index.html` |
| Logo client | `assets/img/clients/zimmer-biomet.svg` — **uniquement après autorisation écrite** (voir §5) | `index.html`, `en/index.html` |
| E-mail | Remplacer `contact@mindsence.fr` par ton adresse réelle | tous les `.html` + `assets/js/main.js` |
| LinkedIn | URL de ton profil (`TODO` dans la section contact) | `index.html`, `en/index.html` |
| Domaine | Remplacer `https://mindsence.fr` par ton domaine définitif | tous les `.html`, `robots.txt`, `sitemap.xml` |

Recherche rapide de tout ce qui reste à traiter :

```bash
grep -rn "TODO\|class=\"todo\"" . --include=*.html --include=*.js --include=*.txt --include=*.xml
```

---

## 2. Activer le formulaire de contact

Un site statique ne peut pas envoyer d'e-mail seul. Tant que rien n'est configuré, le
formulaire ouvre le logiciel de messagerie du visiteur avec le message pré-rempli — ça marche,
mais c'est moins efficace. Pour recevoir les messages directement dans ta boîte mail :

**Option A — Web3Forms** (recommandée : gratuite, sans création de compte)

1. Va sur <https://web3forms.com>, saisis ton e-mail, récupère la clé d'accès reçue par mail.
2. Dans `assets/js/main.js`, en haut du fichier :

```js
var CONTACT = {
  provider: "web3forms",
  web3formsKey: "ta-cle-ici",
  formspreeId: "",
  email: "contact@mindsence.fr"
};
```

**Option B — Formspree** (50 envois/mois en gratuit)

1. Crée un formulaire sur <https://formspree.io>, note l'identifiant présent dans l'URL du endpoint.
2. Même fichier : `provider: "formspree"` et `formspreeId: "xxxxxxxx"`.

---

## 3. Prévisualiser en local

Ouvrir `index.html` directement dans le navigateur fonctionne, mais les liens absolus
(`/en/`, `/mentions-legales.html`) ne se résoudront correctement qu'avec un vrai serveur.
Avec Python :

```bash
python -m http.server 8000
```

Puis <http://localhost:8000>.

---

## 4. Publier sur GitHub Pages

### 4.1 Créer le dépôt et pousser

```bash
git init -b main
git add .
git commit -m "Site vitrine Mindsence"
git remote add origin https://github.com/<ton-compte>/mindsence-site.git
git push -u origin main
```

> Le dépôt peut rester **public** (nécessaire pour GitHub Pages en offre gratuite) : il ne
> contient que le contenu déjà destiné à être public. Le `.gitignore` exclut PDF, DOCX et XLSX
> par sécurité, pour éviter qu'un document d'entreprise n'y arrive par accident.

### 4.2 Activer Pages

Dans le dépôt GitHub → **Settings** → **Pages** :
- *Source* : `Deploy from a branch`
- *Branch* : `main` / `/ (root)` → **Save**

Le site est en ligne sous une minute sur `https://<ton-compte>.github.io/mindsence-site/`.

> ⚠️ Sur cette adresse temporaire, les liens absolus (`/en/`, `/assets/…`) pointent vers la
> racine du domaine et seront cassés. Ils fonctionneront dès que le domaine personnalisé sera
> branché (étape 4.3) — c'est le mode de fonctionnement visé.

### 4.3 Brancher ton domaine

Toujours dans **Settings → Pages → Custom domain**, saisis `mindsence.fr` puis **Save**.
GitHub crée automatiquement un fichier `CNAME` dans le dépôt.

Chez ton registrar (OVH, Gandi, Namecheap…), crée ces enregistrements DNS :

| Type | Nom | Valeur |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `<ton-compte>.github.io.` |

La propagation prend de quelques minutes à 24 h. Coche ensuite **Enforce HTTPS** dans
Settings → Pages (le certificat Let's Encrypt est émis automatiquement et gratuitement).

### 4.4 Mettre à jour le site ensuite

```bash
git add . && git commit -m "Mise à jour du contenu" && git push
```

Le déploiement est automatique.

---

## 5. Point de vigilance : la référence Zimmer Biomet

Deux choses très différentes juridiquement :

- **Citer le nom d'un client** dans une liste de références est un usage courant. Le risque
  se situe surtout du côté de ta clause de confidentialité : vérifie ton contrat de prestation
  ou ton NDA (clauses *confidentialité*, *communication*, *référencement*).
- **Reproduire le logo** est un usage de marque. Il demande une **autorisation écrite** du
  service juridique ou communication du client. Tant que tu ne l'as pas, garde la version
  texte déjà en place — elle est déjà en évidence sur le site.

Dans tous les cas, reste factuel sur la mission : pas de nom de projet interne, pas de chiffre
confidentiel, pas de détail technique non public. La mention légale de non-affiliation est déjà
présente dans les mentions légales et sous la référence.

---

## 6. Structure

```
.
├── index.html              Page d'accueil (FR)
├── mentions-legales.html   Mentions légales + RGPD (FR)
├── 404.html                Page d'erreur
├── robots.txt
├── sitemap.xml
├── .nojekyll               Désactive le traitement Jekyll de GitHub Pages
├── en/
│   ├── index.html          Home page (EN)
│   └── legal.html          Legal notice (EN)
└── assets/
    ├── css/style.css
    ├── js/main.js          Menu, animations, formulaire
    └── img/
        ├── favicon.svg
        └── mindsence-logo.png
```

---

## 7. Choix techniques

- **Aucun framework, aucun build** : les fichiers publiés sont les fichiers sources. Rien ne
  peut casser au déploiement, et le site sera encore modifiable dans dix ans.
- **Aucun cookie, aucun traceur** : pas de bandeau de consentement à gérer.
- **Accessibilité** : lien d'évitement, navigation au clavier, contrastes conformes AA,
  `prefers-reduced-motion` respecté.
- **SEO** : balises Open Graph, `hreflang` FR/EN, données structurées JSON-LD `ProfessionalService`,
  sitemap.
- La seule ressource externe est la police Inter (Google Fonts). Pour l'éliminer aussi,
  héberge la police en local et retire les balises `<link>` vers `fonts.googleapis.com`.
