# 🌷 Amsterdam · Notre séjour

Appli de séjour pour le week-end à Amsterdam (18 – 20 décembre) :
programme, retour à l'hôtel, wallet de billets, infos pratiques, phrases en néerlandais et Tulpje, le petit assistant.

## Tester en local
1. Ouvrir le dossier dans VS Code.
2. Installer l'extension **Live Server**.
3. Clic droit sur `index.html` → **Open with Live Server**.

## Mettre en ligne avec GitHub Pages
```bash
git init
git add .
git commit -m "Appli séjour Amsterdam"
git branch -M main
git remote add origin https://github.com/TON-PSEUDO/amsterdam-sejour.git
git push -u origin main
```
Puis sur GitHub : **Settings → Pages → Source : Deploy from a branch → main / (root) → Save**.
L'appli est en ligne après 1 à 2 minutes : `https://TON-PSEUDO.github.io/amsterdam-sejour/`

## L'installer sur le téléphone
- **iPhone (Safari)** : bouton Partager → « Sur l'écran d'accueil ».
- **Android (Chrome)** : menu ⋮ → « Installer l'application ».

## Billets de train
Les billets s'ajoutent depuis l'onglet **Billets** de l'appli (capture d'écran du QR code).
Ils restent uniquement sur le téléphone. **Ne jamais mettre un billet dans ce dépôt** : il est public.

## Modifier le programme
Tout est dans `js/data.js` : horaires, lieux, infos, phrases et liste à réserver.
Après une modification, augmente le numéro de version dans `sw.js` (`amsterdam-v2` → `amsterdam-v3`)
pour que le téléphone récupère la nouvelle version.