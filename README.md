# ru-fr-tutor-paris

Landing site for a French tutor in Paris. Static-first, multilingual, with a Paris-time schedule and light/dark theme.

[![QA](https://github.com/SarkissArmaniUS/ru-fr-tutor-paris/actions/workflows/qa.yml/badge.svg)](https://github.com/SarkissArmaniUS/ru-fr-tutor-paris/actions/workflows/qa.yml)

> Deployment: the site will be hosted on Cloudflare in the coming days. Until then, run it locally with the steps below.

## Features

- Languages: French (default, served at `/`), English (`/en`), Russian (`/ru`), Ukrainian (`/uk`).
- Pages: home, programme (`/parcours`), teacher (`/professeur`), legal notice (`/mentions-legales`).
- Top bar with the tutor's opening status in Paris time and a switch to the visitor's local time.
- Booking form that opens a prefilled email draft (`mailto:`). No data is stored on a server.
- Light and dark theme, remembered in the browser.
- One-time intro animation per browser session.
- No analytics, trackers or advertising cookies.

## SEO

- Localized `title` and `description` for every page, with Open Graph and Twitter card metadata.
- `<html lang>` set per locale, `og:locale` set to `fr_FR`, `en_US`, `ru_RU`, `uk_UA`.
- Canonical URLs and `hreflang` alternates for all four languages, with French as `x-default`.
- `sitemap.xml` and `robots.txt` generated from the app.
- JSON-LD structured data: `EducationalOrganization` with the service area (Paris) and `FAQPage`.
- Semantic headings (one `h1` per page), descriptive link text and alt text on images.
- Local SEO ideas to do outside the code: create a Google Business Profile for Paris, ask for reviews, and keep the same name, address and phone everywhere the business is listed.

## Legal context (France / EU)

The site is a brochure for a professional tutor who works in France. It is designed to meet the French and EU rules that apply to such a site:

- **Legal notice (mentions légales).** Required for any professional website by article 1-1 of the LCEN law (*loi pour la confiance dans l'économie numérique*, 2004, as amended by the SREN law of 2024). The page `/mentions-legales` lists the publisher, legal form, SIRET, director of publication and hosting provider. The footer links to it on every page.
- **VAT.** The micro-entrepreneur status is shown with the mention "TVA non applicable, article 293 B du CGI" under the prices.
- **Personal data (GDPR).** The booking form does not store data on a server. It opens the visitor's own email client, so the data goes only where the visitor sends it. Before launch, add a short privacy notice that describes how the email is used and how long it is kept.
- **Cookies and trackers.** No analytics or advertising trackers are loaded. The theme and intro settings are kept in the browser's local storage, not in tracking cookies. CNIL allows some strictly necessary and audience-measurement storage without consent; this site uses none of it.
- **Hosting and contact.** Phone numbers use `tel:` links and email uses `mailto:` links. No call tracking is used.

This section is a technical summary, not legal advice. Check the details against official sources before launch:

- Service-Public (business websites): https://entreprendre.service-public.gouv.fr/vosdroits/F37351
- CNIL (cookies and trackers): https://www.cnil.fr/fr/cookies-et-autres-traceurs
- Legifrance (LCEN): https://www.legifrance.gouv.fr

## Tech stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS 4
- Vitest for tests, ESLint for linting

## Getting started

Requirements: Node.js 20 or newer, npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Generate route types and run `tsc` |
| `npm run lint` | Run ESLint |
| `npm run test` | Run the Vitest suite |
| `npm run qa` | Typecheck, lint, test and build |

## Project structure

```
src/
  app/            Routes: root redirects, [lang] pages, sitemap, robots
  components/     Header, footer, top bar, booking form, level explorer, theme toggle
  config/         Legal details (LEGAL_INFO) and design flags
  data/           Site data, pricing and the weekly schedule
  i18n/           Locale config, routing helpers and dictionaries (fr, en, ru, uk)
tests/            i18n and copy tests
public/images/    Hero and section photos
```

## Before going live

Replace the placeholders:

- `src/config/legal.ts`: name, legal form, SIRET, address, phone, email, publication director, hosting provider.
- `src/data/schedule.ts`: real opening hours (Europe/Paris).
- `src/data/pricing.ts`: lesson prices.
- Badge figure in the translation files (currently "50").
- Teacher photo, diploma and experience text.
- Domain in `src/data/site.ts`.
- Privacy notice (see the legal section above).

Check the legal notice, VAT wording and the privacy notice with an accountant or lawyer before launch.

---

# ru-fr-tutor-paris (Français)

Site vitrine pour un professeur de français à Paris. Principalement statique, multilingue, avec un horaire affiché à l'heure de Paris et un thème clair/sombre.

> Déploiement : le site sera hébergé sur Cloudflare dans les prochains jours. D'ici là, lancez-le en local avec les étapes ci-dessous.

## Fonctionnalités

- Langues : français (par défaut, à la racine `/`), anglais (`/en`), russe (`/ru`), ukrainien (`/uk`).
- Pages : accueil, programme (`/parcours`), professeur (`/professeur`), mentions légales (`/mentions-legales`).
- Bandeau supérieur indiquant si le professeur est disponible, à l'heure de Paris, avec un bouton pour afficher l'heure locale du visiteur.
- Formulaire de réservation qui ouvre un e-mail pré-rempli (`mailto:`). Aucune donnée n'est enregistrée sur un serveur.
- Thème clair et sombre, mémorisé dans le navigateur.
- Animation d'introduction, une seule fois par session de navigation.
- Aucun outil d'analyse, aucun traceur ni cookie publicitaire.

## Référencement (SEO)

- `title` et `description` localisés pour chaque page, avec les métadonnées Open Graph et Twitter.
- Attribut `<html lang>` défini par langue, `og:locale` : `fr_FR`, `en_US`, `ru_RU`, `uk_UA`.
- URL canoniques et balises `hreflang` pour les quatre langues, le français étant `x-default`.
- `sitemap.xml` et `robots.txt` générés par l'application.
- Données structurées JSON-LD : `EducationalOrganization` avec la zone de service (Paris) et `FAQPage`.
- Titres sémantiques (un seul `h1` par page), liens descriptifs et texte alternatif pour les images.
- Référencement local à faire hors du code : créer une fiche Google Business Profile pour Paris, demander des avis, et garder le même nom, la même adresse et le même téléphone partout où l'activité est référencée.

## Cadre juridique (France / UE)

Le site est une vitrine pour un professeur indépendant qui exerce en France. Il est conçu pour respecter les règles françaises et européennes applicables à ce type de site :

- **Mentions légales.** Obligatoires pour tout site professionnel en vertu de l'article 1-1 de la LCEN (*loi pour la confiance dans l'économie numérique*, 2004, modifiée par la loi SREN de 2024). La page `/mentions-legales` indique l'éditeur, la forme juridique, le numéro SIRET, le directeur de la publication et l'hébergeur. Le pied de page renvoie vers cette page sur chaque écran.
- **TVA.** Le statut de micro-entrepreneur est indiqué par la mention « TVA non applicable, article 293 B du CGI » sous les tarifs.
- **Données personnelles (RGPD).** Le formulaire de réservation n'enregistre rien sur un serveur. Il ouvre la messagerie du visiteur, donc les données ne vont que là où le visiteur les envoie. Avant la mise en ligne, ajoutez une courte politique de confidentialité qui décrit l'usage de l'e-mail et sa durée de conservation.
- **Cookies et traceurs.** Aucun outil d'analyse ni traceur publicitaire n'est chargé. Le thème et l'introduction sont mémorisés dans le stockage local du navigateur, et non dans des cookies de suivi. La CNIL autorise certains traceurs strictement nécessaires ou de mesure d'audience sans consentement ; ce site n'en utilise aucun.
- **Hébergement et contact.** Les numéros de téléphone utilisent des liens `tel:` et l'e-mail des liens `mailto:`. Aucun suivi d'appels n'est utilisé.

Cette section est un résumé technique, pas un avis juridique. Vérifiez les détails sur les sources officielles avant la mise en ligne :

- Service-Public (sites professionnels) : https://entreprendre.service-public.gouv.fr/vosdroits/F37351
- CNIL (cookies et traceurs) : https://www.cnil.fr/fr/cookies-et-autres-traceurs
- Légifrance (LCEN) : https://www.legifrance.gouv.fr

## Stack technique

- Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS 4
- Vitest pour les tests, ESLint pour le linting

## Démarrage

Prérequis : Node.js 20 ou plus récent, npm.

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lancer le serveur de développement |
| `npm run build` | Créer une version de production |
| `npm run start` | Servir la version de production |
| `npm run typecheck` | Générer les types des routes et lancer `tsc` |
| `npm run lint` | Lancer ESLint |
| `npm run test` | Lancer les tests Vitest |
| `npm run qa` | Vérification des types, lint, tests et build |

## Structure du projet

```
src/
  app/            Routes : redirections racine, pages [lang], sitemap, robots
  components/     En-tête, pied de page, bandeau, formulaire, niveaux, bouton de thème
  config/         Informations légales (LEGAL_INFO) et options de design
  data/           Données du site, tarifs et horaires hebdomadaires
  i18n/           Configuration des langues, utilitaires de routage et dictionnaires (fr, en, ru, uk)
tests/            Tests i18n et des textes
public/images/    Photos de la page d'accueil et des sections
```

## Avant la mise en ligne

Remplacez les valeurs provisoires :

- `src/config/legal.ts` : nom, forme juridique, SIRET, adresse, téléphone, e-mail, directeur de la publication, hébergeur.
- `src/data/schedule.ts` : horaires réels (Europe/Paris).
- `src/data/pricing.ts` : tarifs des cours.
- Le chiffre du badge dans les fichiers de traduction (actuellement « 50 »).
- Photo du professeur, diplômes et texte sur l'expérience.
- Le domaine dans `src/data/site.ts`.
- La politique de confidentialité (voir la section juridique ci-dessus).

Faites vérifier les mentions légales, la formulation sur la TVA et la politique de confidentialité par un expert-comptable ou un avocat avant la mise en ligne.
