<p align="center"><img src="icon-512.png" alt="Logo Cypher" width="160"></p>

<p align="center"><strong>Français</strong> · <a href="README.en.md">English</a></p>

# Cypher

Cypher protège tes phrases de récupération de portefeuille crypto, tes mots de passe et tes codes de secours. Tout se passe sur ton appareil, sans connexion, sans compte et sans serveur.

> **Avant de l'utiliser pour de vrai.** Ce code n'a pas été audité par un tiers. Fais un essai complet avec un portefeuille vide. Si tu perds ta clé, personne ne peut retrouver tes données.

## Quel onglet choisir ?

| Je veux… | Onglet |
| --- | --- |
| Noter ma phrase de récupération sans qu'on puisse s'en servir | Créer un leurre |
| Récupérer ma vraie phrase | Retrouver l'original |
| M'assurer que j'ai bien recopié mon leurre | Vérifier |
| Répartir ma phrase entre plusieurs lieux ou personnes | Partager |
| Protéger un mot de passe, des codes 2FA ou un texte | Note secrète |

## Voir la démo

Le bouton « Voir la démo » joue tout le parcours automatiquement, avec une fausse phrase et des explications à l'écran. Si une voix est installée sur l'appareil, elle lit les explications. Tu peux mettre en pause, couper la voix ou arrêter à tout moment. La saisie est bloquée pendant la démo.

## S'entraîner d'abord

Le bouton « S'entraîner avec une fausse phrase » te fait parcourir les gestes essentiels sans risque : créer un leurre, vérifier ta copie, retrouver l'original. La phrase est tirée au hasard, et tu peux essayer une clé fausse pour voir ce qui se passe.

Ne dépose jamais de fonds sur une phrase d'exercice, et n'y utilise ni ta vraie phrase ni ta vraie clé. L'entraînement ne remplace pas un essai complet avec un portefeuille vide.

## Les onglets en détail

### Créer un leurre

**À quoi ça sert.** Ta phrase de récupération donne accès à tous tes fonds. Écrite telle quelle sur un papier, elle suffit à te voler. Cypher la transforme en une autre phrase, elle aussi valide : le leurre. Celui qui le trouve ouvre un portefeuille vide, et rien ne lui indique qu'une autre phrase existe.

**Comment faire.**

1. Passe l'appareil en mode avion.
2. Saisis ta phrase (12, 15, 18, 21 ou 24 mots, en français ou en anglais). Les accents sont facultatifs.
3. Choisis une clé secrète d'au moins 12 caractères, ou clique sur « Proposer une clé solide ».
4. Confirme la clé et crée le leurre.
5. Recopie le leurre sur papier ou sur métal, ou imprime la fiche. Garde la clé ailleurs.

**Astuce.** Tu peux laisser une petite somme sur le portefeuille du leurre pour le rendre plus crédible.

### Retrouver l'original

**À quoi ça sert.** C'est l'opération inverse : le leurre et la clé redonnent ta vraie phrase.

**Attention.** Une clé fausse donne aussi une phrase valide, sans message d'erreur. C'est voulu, pour ne pas aider un voleur. Vérifie donc toujours que l'adresse du portefeuille est bien la tienne.

**Anciens leurres.** Coche « CYPHER v1 » pour relire un leurre créé avec la première version, puis recrée-le : ce format était fragile.

### Vérifier

**À quoi ça sert.** Un seul mot mal recopié peut te faire perdre l'accès à tes fonds. Cet onglet contrôle ta copie avant que tu ne t'y fies.

**Comment faire.** Saisis le leurre depuis ta copie papier, puis ta clé et ta phrase d'origine. Trois réponses sont possibles :

- **Tout concorde** : ta copie est bonne.
- **Erreur de copie** : Cypher indique quels mots corriger.
- **Ça ne concorde pas** : la clé ou la phrase d'origine n'est pas la bonne.

Ta vraie phrase n'est jamais réaffichée.

### Partager

**À quoi ça sert.** Une seule copie peut brûler ou être volée. Ici, tu découpes ta phrase en plusieurs parts, et quelques-unes suffisent pour la reconstituer.

| Parts créées | Parts nécessaires | Parts que tu peux perdre |
| --- | --- | --- |
| 3 | 2 | 1 |
| 5 | 3 | 2 |
| 7 | 4 | 3 |

Sous le nombre nécessaire, les parts ne révèlent rien de la phrase.

**Découper.** Saisis la phrase, choisis le nombre de parts et recopie chacune sur une feuille séparée.

**Reconstituer.** Ajoute les parts une par une, dans n'importe quel ordre. Cypher refuse une part mal recopiée, en double ou venant d'un autre découpage.

**Le plus sûr.** Découpe ton leurre plutôt que ta vraie phrase. Même si des proches réunissent leurs parts, il leur faudra encore ta clé.

Une part compte 19, 22, 25, 28 ou 31 mots. Ce n'est pas une phrase de portefeuille, et seul Cypher sait la lire : garde une copie de l'application avec tes parts.

### Note secrète

**À quoi ça sert.** À protéger tout ce qui n'est pas une phrase de récupération : codes de secours 2FA, mot de passe principal, clé privée, code de coffre, consignes pour ta famille.

**Chiffrer.** Écris ton texte (20 000 caractères maximum) et choisis une clé. Tu obtiens un bloc qui commence par `CYPHER-NOTE-1.`, à copier ou à enregistrer en fichier. Tu peux le garder dans un e-mail, un cloud ou sur une clé USB.

**Déchiffrer.** Colle le bloc et saisis la clé.

**Différence avec le leurre.** Une note chiffrée se voit : on sait qu'il y a un secret, sans pouvoir le lire. Et une clé fausse affiche une erreur. Pour une phrase de récupération, préfère le leurre.

## Imprimer une fiche

Un bouton « Imprimer une fiche » apparaît après la création d'un leurre, d'un découpage ou d'une note chiffrée. La fiche contient les mots numérotés et un QR code ; pour une note, elle contient le bloc chiffré, sans QR code s'il est trop long. Pour relire le QR code, scanne-le avec l'appareil photo d'un téléphone et colle le texte dans Cypher.

- La fiche d'un leurre s'intitule « Phrase de récupération » et ne mentionne ni leurre ni Cypher. Décoche « En-têtes et pieds de page » dans la fenêtre d'impression, sinon le navigateur peut ajouter l'adresse du site.
- Une imprimante peut garder une copie de ce qu'elle imprime. Évite les imprimantes partagées ou professionnelles, surtout pour les parts : elle les verrait toutes.
- Ta phrase d'origine et ta clé ne sont jamais imprimées.

## Langue de l'application

Le bouton en haut à droite passe l'application du français à l'anglais, et inversement. Rien n'est effacé, et ton choix est retenu sur l'appareil. À la première ouverture, Cypher suit la langue du navigateur. La langue de l'application ne change pas celle de ta phrase.

## Phrases en français

Cypher reconnaît seul la langue de la phrase. Le leurre et les parts restent dans la même langue, et c'est indispensable : la même phrase traduite ouvrirait un autre portefeuille. Beaucoup de portefeuilles n'acceptent que l'anglais : vérifie que le tien accepte le français.

## Bien choisir sa clé

- Toute la protection repose sur elle. Le mieux est la clé de 7 mots proposée par l'application.
- Évite les dates, les prénoms, les citations et les mots de passe déjà utilisés.
- Majuscules, accents et espaces intérieurs comptent.
- Ne la range jamais avec le leurre ou la note.

## Installer

- **Sur un site** : publie le contenu du dossier en HTTPS (GitHub Pages, Vercel). Après la première ouverture, l'application fonctionne sans réseau et s'installe sur l'écran d'accueil.
- **Sur clé USB** : ouvre `index.html` dans un navigateur récent.

## Vérifier que le fichier est authentique

Une fausse copie de Cypher pourrait voler tes phrases. Avant de l'utiliser, compare l'empreinte SHA-256 de ton `index.html` à celle-ci :

```
dbc53d2b00b52be75497134ece9e61b4ebb0676764baf43f70fd75601f288bad
```

- **Windows** (PowerShell) : `Get-FileHash index.html`
- **macOS** : `shasum -a 256 index.html`
- **Linux** : `sha256sum index.html`

Si un seul caractère diffère (majuscules et minuscules se valent), n'utilise pas le fichier. Lis toujours l'empreinte sur le dépôt officiel, [github.com/MoonRoadx/enigma-demo](https://github.com/MoonRoadx/enigma-demo), jamais dans un README reçu avec le fichier.

## Ce que Cypher ne peut pas faire

- **Te protéger d'un appareil infecté.** Un logiciel espion lit ce que tu tapes. Utilise un appareil sain et hors ligne.
- **Empêcher d'essayer des clés.** Celui qui a ton leurre peut tester des clés et comparer les adresses obtenues à la blockchain. Chaque essai est ralenti, mais une clé faible finira par tomber.
- **Garantir l'effacement de la mémoire.** L'écran est vidé après 5 minutes, mais ferme le navigateur après usage.

---

## Pour les développeurs

### Modifier le code

1. Modifie `index.html`.
2. Lance `node update-csp.mjs`. Sans cette étape, le navigateur bloque le code modifié. Le script met aussi à jour l'empreinte dans les deux README.
3. Change le numéro de version dans `sw.js`, sinon les utilisateurs gardent l'ancienne version.

La politique de sécurité de la page interdit toute connexion sortante (`connect-src 'none'`).

Les formats ci-dessous suffisent à relire les données sans l'application. N'en change aucune valeur : les données existantes deviendraient illisibles.

### Leurre (format v2)

1. Convertir la phrase en entropie BIP-39 (`n` = 16, 20, 24, 28 ou 32 octets) et vérifier la somme de contrôle.
2. Clé secrète : normalisation NFKC, espaces de début et de fin retirés, UTF-8.
3. `K` = Argon2id(clé, sel = `cypher-seed-vault-v2`, mémoire = 65536 Kio, passes = 6, parallélisme = 1, 32 octets).
4. Couper l'entropie en deux moitiés `L` et `R`. Pour `i` de 0 à 9 :
   `L, R = R, L xor HMAC-SHA256(K, "v2|" + n + "|" + i + "|" + R)` (HMAC tronqué à `n/2` octets, `n` et `i` en décimal).
5. Reconvertir `L + R` en phrase BIP-39 avec la liste de mots de la phrase de départ. Pour relire, faire les tours dans l'ordre inverse.

Vecteur de test :

- Phrase : `abandon` × 11 puis `about`
- Clé : `correct horse battery`
- Leurre : `mistake lift sure pottery argue ceiling soul museum tooth flavor air rescue`

Le sel est fixe, car un leurre n'a pas de place pour en stocker un.

### Parts

Partage de Shamir sur l'entropie BIP-39, octet par octet, dans GF(256) avec le polynôme `0x11b`. La part numéro `x` est la valeur du polynôme en `x`, le secret est sa valeur en 0.

Octets d'une part : `langue << 4 | seuil` (langue : 1 pour l'anglais, 2 pour le français), `x << 4 | total`, lot aléatoire (4 octets), données (`n` octets), puis les 4 premiers octets du SHA-256 de tout ce qui précède. L'ensemble est complété par des bits à 0 jusqu'à un multiple de 11, puis écrit avec les mots BIP-39 de la même langue. Ce format est propre à Cypher et n'est pas compatible avec SLIP-39.

### Note secrète

`CYPHER-NOTE-1.` suivi du base64url, sans `=`, de : sel (16 octets), IV (12 octets), texte chiffré et étiquette GCM (16 octets).

- Clé : Argon2id avec les mêmes réglages que le leurre, mais avec le sel aléatoire de la note.
- Chiffrement : AES-256-GCM, avec `CYPHER-NOTE-1.` comme données associées.
- Texte clair : UTF-8, puis un octet `0x80`, puis des octets `0x00` jusqu'à un multiple de 64.

### Licences tierces

Argon2id provient de [hash-wasm](https://github.com/Daninet/hash-wasm) 4.13.0, licence MIT, © Dani Biro.

Les QR codes proviennent de [uqr](https://github.com/unjs/uqr) 0.1.3, licence MIT.
