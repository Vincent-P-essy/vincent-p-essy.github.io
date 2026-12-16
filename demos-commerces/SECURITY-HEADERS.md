# En-têtes HTTP des démonstrations

Ces pages statiques contiennent une politique CSP dans le HTML. Ce fichier documente la configuration du serveur HTTPS ou du CDN. Il ne modifie pas les réponses de GitHub Pages.

## Configuration proposée

Appliquer ces en-têtes aux réponses HTML des trois commerces. La galerie et les sites doivent être servis depuis la même origine pour que les aperçus fonctionnent.

```http
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; frame-ancestors 'self'
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), clipboard-write=(self)
```

Pour la galerie, y compris le chemin de répertoire qui sert son fichier d’index, remplacer uniquement la première ligne par la politique suivante.

```http
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'self'; frame-ancestors 'none'
```

## Points à contrôler

- La directive `frame-ancestors` exige une CSP en en-tête HTTP. Sur les sites, `'self'` autorise l’aperçu interne. Sur un site marchand autonome, choisir `'none'` si aucune intégration n’est requise. `frame-src` définit les contenus que la page peut elle-même intégrer.
- La CSP du serveur et celle du HTML s’appliquent ensemble. Garder les deux cohérentes. Le formulaire de démonstration reste local. Avant de le connecter à un service, adapter précisément `form-action` et, en cas de requêtes JavaScript, `connect-src`. Réviser également la notice de confidentialité.
- Servir les scripts en `text/javascript`, les feuilles de style en `text/css` et les polices en `font/woff2`. Appliquer aussi `nosniff` aux ressources.
- HSTS couvre tout le nom d’hôte, y compris les autres répertoires. Valider le certificat, son renouvellement et la redirection HTTP vers HTTPS avant activation. Commencer par une durée courte, puis passer à un an. Évaluer les sous-domaines avant tout ajout de `includeSubDomains` ou de préchargement.
- Tester la copie de lien sur HTTPS, les aperçus mobiles, les polices, les filtres et les formulaires. Vérifier les en-têtes dans le navigateur ou avec `curl -I` sur chaque type de page. Contrôler les violations CSP dans la console.
- Conserver `noindex` sur ces entreprises fictives. Pour un commerce réel, remplacer les exemples, les identifiants, les liens canoniques et les aperçus sociaux avant de revoir l’indexation. Dans le JSON-LD, `DrivingSchool` est une extension locale qui complète `LocalBusiness` et `EducationalOrganization`.

## Références

- [MDN sur frame-ancestors](https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)
- [MDN sur HSTS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security)
- [OWASP sur les en-têtes HTTP](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
