# Cypher

Application web hors ligne qui transforme une phrase de récupération BIP-39 en une autre phrase BIP-39 valide (le leurre). La même clé secrète permet de revenir à l'original.

Ce code n'a pas été audité par un tiers. Fais un essai complet avec un portefeuille vide avant tout usage réel.

## Utilisation

- En ligne : publie le contenu du dossier en HTTPS (GitHub Pages, Vercel). L'application s'installe et fonctionne ensuite sans réseau.
- Sur clé USB : ouvre `index.html` dans un navigateur récent.

## Modifier le code

1. Modifie `index.html`.
2. Lance `node update-csp.mjs`. Sans cette étape, le navigateur bloque le code modifié.
3. Change le numéro de version dans `sw.js`, sinon les utilisateurs gardent l'ancienne version.

## Format v2

Cette description suffit à relire un leurre sans l'application. Ne change aucune de ces valeurs : les leurres existants deviendraient illisibles.

1. Convertir la phrase en entropie BIP-39 (`n` = 16, 20, 24, 28 ou 32 octets) et vérifier la somme de contrôle.
2. Clé secrète : normalisation NFKC, espaces de début et de fin retirés, UTF-8.
3. `K` = Argon2id(clé, sel = `cypher-seed-vault-v2`, mémoire = 65536 Kio, passes = 6, parallélisme = 1, 32 octets).
4. Couper l'entropie en deux moitiés `L` et `R`. Pour `i` de 0 à 9 :
   `L, R = R, L xor HMAC-SHA256(K, "v2|" + n + "|" + i + "|" + R)` (HMAC tronqué à `n/2` octets, `n` et `i` en décimal).
5. Reconvertir `L + R` en phrase BIP-39. Pour relire, faire les tours dans l'ordre inverse.

Vecteur de test :

- Phrase : `abandon` × 11 puis `about`
- Clé : `correct horse battery`
- Leurre : `mistake lift sure pottery argue ceiling soul museum tooth flavor air rescue`

## Limites

- Le sel est fixe, car le leurre n'a pas de place pour en stocker un. La solidité dépend donc de la clé : préfère 7 mots tirés au hasard.
- Une clé fausse produit une phrase valide sans erreur. C'est voulu.
- Qui possède le leurre peut tester des clés et comparer les adresses obtenues à la blockchain. Argon2id ralentit ces essais sans les empêcher.
- JavaScript ne garantit pas l'effacement de la mémoire. Ferme le navigateur après usage.

## Licence tierce

Argon2id provient de [hash-wasm](https://github.com/Daninet/hash-wasm) 4.13.0, licence MIT, © Dani Biro.
