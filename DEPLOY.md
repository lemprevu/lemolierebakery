# Déployer Le Molière sur Vercel (guide pas à pas)

Ce guide part de zéro et va jusqu'au site en ligne. Stack : **Vercel** (hébergement)
+ **Neon** (base de données Postgres) + **Vercel Blob** (photos uploadées). Tout est
gratuit.

---

## 0. Ce qui est déjà fait

- ✅ Le code est adapté pour Vercel (Neon + Blob), il compile en production.
- ✅ La base Neon est créée, migrée, et contient le compte admin + la galerie.

Il reste : mettre le code à jour sur GitHub, brancher Blob, régler les variables
d'environnement, et redéployer.

---

## 1. Réglage Vercel : Root Directory

Ton app est dans le sous-dossier `web/`. Vercel doit le savoir.

1. Vercel → ton projet → **Settings** → **Build and Deployment**
2. **Root Directory** → **Edit** → tape `web` → **Save**

---

## 2. Créer le stockage de photos (Vercel Blob)

1. Vercel → ton projet → onglet **Storage** → **Create Database** → choisis **Blob**
2. Donne-lui un nom (ex. `lemoliere-photos`) → **Create**
3. Connecte-le au projet quand il te le propose.

➡️ Vercel ajoute alors **automatiquement** la variable `BLOB_READ_WRITE_TOKEN`.
Tu n'as rien à copier-coller pour celle-là.

---

## 3. Régler les variables d'environnement

Vercel → ton projet → **Settings** → **Environment Variables**. Ajoute ces variables
(pour **Production**, **Preview** et **Development** — coche les trois) :

| Name | Value |
|---|---|
| `DATABASE_URL` | ta chaîne de connexion Neon complète (`postgresql://...sslmode=require`) |
| `AUTH_SECRET` | une longue chaîne aléatoire (voir ci-dessous) |
| `ADMIN_EMAIL` | l'email de connexion admin que tu veux |
| `ADMIN_PASSWORD` | un mot de passe admin **fort** |
| `ADMIN_NAME` | ex. `Le Molière` |

`BLOB_READ_WRITE_TOKEN` est déjà là grâce à l'étape 2.

Les variables `SMTP_*` sont **optionnelles** — sans elles, l'email de confirmation
est simplement enregistré dans les logs au lieu d'être envoyé. Tu pourras les
ajouter plus tard quand tu auras un service d'envoi d'emails.

---

## 4. Mettre le code à jour sur GitHub

Vercel redéploie automatiquement à chaque changement sur GitHub. Il faut donc y
pousser la version adaptée. Le plus simple si tu n'es pas à l'aise avec la ligne
de commande : **GitHub Desktop**.

1. Installe [GitHub Desktop](https://desktop.github.com/) et connecte ton compte.
2. Ouvre ton dépôt `lemoliere` dedans (File → Add Local Repository → choisis le
   dossier `lemoliere`).
3. Il liste tous les fichiers modifiés → écris un petit message (ex.
   "Adaptation Vercel : Neon + Blob") → **Commit to main** → **Push origin**.

> ⚠️ Le fichier `web/.env` (qui contient ton mot de passe de base) **ne doit pas**
> partir sur GitHub. Le `.gitignore` est configuré pour l'exclure — vérifie juste
> qu'il n'apparaît **pas** dans la liste des fichiers à envoyer.

---

## 5. Redéployer

Vercel → onglet **Deployments** → le push de l'étape 4 déclenche un déploiement
automatiquement. Sinon : dernier déploiement → **⋯** → **Redeploy**.

Attends la fin (~2 min). Ton site est en ligne sur `https://ton-projet.vercel.app`.

---

## 6. Vérifier que tout marche

- [ ] La page d'accueil et `/creations` s'affichent
- [ ] `/admin` te redirige vers la connexion, et tu peux te connecter avec
      `ADMIN_EMAIL` / `ADMIN_PASSWORD`
- [ ] Envoie une demande de test sur `/request` avec une photo → elle apparaît
      dans `/admin` avec la photo visible
- [ ] Renseigne l'adresse et le téléphone dans `/admin/settings` (ils sont vides
      pour l'instant, exprès) → ils apparaissent en bas du site et sur `/visit-us`

---

## 7. Sécurité — à faire une fois en ligne

- **Change le mot de passe Neon** (tu l'avais partagé en clair). Dans Neon →
  ton projet → Connection Details → Reset password. Puis remplace la valeur de
  `DATABASE_URL` dans les variables Vercel par la nouvelle, et redéploie.
- **Utilise un vrai mot de passe admin** dans `ADMIN_PASSWORD` (pas la valeur de
  dev). Si tu le changes après coup, relance le seed OU dis-moi et je te montre.

---

## Notes

- **Première mise en ligne du compte admin** : le compte est déjà dans Neon (créé
  pendant l'adaptation). Si un jour tu changes `ADMIN_EMAIL`/`ADMIN_PASSWORD` dans
  Vercel, ça ne recrée pas le compte tout seul — il faut relancer `npm run seed:admin`
  localement avec les nouvelles valeurs, ou me demander.
- **Nom de domaine perso** : Vercel → Settings → Domains → tu peux brancher un
  `.com` à toi plus tard, gratuitement (hors prix du domaine lui-même).
