# Todo List API – Documentation Complète

## Présentation
Ce projet est une API RESTful de gestion de tâches (Todo List) avec authentification, permissions, upload de fichiers et historique d’actions. Il est construit avec Node.js, Express, TypeScript, Prisma (MySQL), JWT, Zod et Multer.

---

## Structure du projet

```
├── index.ts                  # Point d'entrée principal (Express)
├── prisma/
│   └── schema.prisma         # Schéma de la base de données Prisma
├── src/
│   ├── controllers/          # Logique des routes (Task, Auth, ActionLog...)
│   ├── middlewares/          # Middlewares (auth, upload, validation...)
│   ├── repositories/         # Accès base de données (Prisma)
│   ├── routes/               # Définition des routes Express
│   ├── services/             # Logique métier (Task, User, ActionLog...)
│   ├── types/                # Types TypeScript (Task, User...)
│   ├── utils/                # Utilitaires (prismaClient, messages...)
│   └── validators/           # Validation des données (Zod)
├── uploads/                  # Fichiers uploadés (images, docs...)
├── package.json              # Dépendances et scripts
├── nodemon.json              # Config Nodemon
├── tsconfig.json             # Config TypeScript
└── .env                      # Variables d'environnement (DB, JWT...)
```

---

## Fonctionnement général

- **index.ts** : Initialise Express, charge les routes, configure le JSON, le dossier uploads, et démarre le serveur.
- **Controllers** : Reçoivent les requêtes, appellent les services, renvoient la réponse.
- **Services** : Contiennent la logique métier (vérification des droits, gestion des tâches, etc).
- **Repositories** : Font les requêtes à la base de données via Prisma.
- **Middlewares** :
  - `authMiddleware` : Vérifie le token JWT et ajoute l'utilisateur à la requête.
  - `fileUpload` : Gère l'upload des fichiers.
  - `validate` : Valide les données avec Zod.
- **Types** : Définissent la structure des objets (Task, User, etc).
- **Validators** : Schémas Zod pour valider les entrées utilisateur.

---

## Authentification & Access Token

- Lors de l'inscription (`/todo/auth/register`) ou de la connexion (`/todo/auth/login`), un **token JWT** est généré et renvoyé au client.
- Ce token doit être envoyé dans le header `Authorization: Bearer <token>` pour toutes les routes protégées.
- Le middleware `authMiddleware` vérifie ce token à chaque requête protégée, décode l'utilisateur et l'attache à `req.user`.
- Le token contient l'id, l'email et le nom de l'utilisateur, et expire au bout de 2h.

---

## Gestion des tâches & permissions

- **Tous les utilisateurs** peuvent voir toutes les tâches (`GET /todo/tasks`).
- **Seul le propriétaire** d'une tâche ou un utilisateur ayant reçu la permission peut la modifier ou la supprimer.
- Les permissions sont gérées via le modèle `TaskPermission` et vérifiées dans le service `TaskService`.
- L'upload de fichiers/images est géré via le middleware `fileUpload` et stocké dans `/uploads`.

---

## Historique des actions

- Chaque action (création, lecture, modification, suppression) sur une tâche est loggée dans `ActionLog`.
- L'historique est accessible via `GET /todo/tasks/history` (token requis).

---

## Exemple de flux d'authentification

1. **Inscription** :
   - POST `/todo/auth/register` avec name, email, password
   - Retourne un token JWT
2. **Connexion** :
   - POST `/todo/auth/login` avec email, password
   - Retourne un token JWT
3. **Utilisation du token** :
   - Pour toute requête protégée, ajouter le header :
     `Authorization: Bearer <token>`

---

## Endpoints principaux

### Authentification
- POST `/todo/auth/register` : inscription
- POST `/todo/auth/login` : connexion

### Tâches
- GET `/todo/tasks` : liste des tâches
- POST `/todo/tasks` : créer une tâche (auth + upload possible)
- GET `/todo/tasks/:id` : voir une tâche
- PUT/PATCH `/todo/tasks/:id` : modifier une tâche (auth + permissions)
- DELETE `/todo/tasks/:id` : supprimer une tâche (auth + permissions)
- POST `/todo/tasks/:id/permissions` : accorder des droits à un autre utilisateur

### Historique
- GET `/todo/tasks/history` : voir l’historique des actions

---

## Sécurité
- Les mots de passe sont hashés avec bcrypt.
- Les tokens JWT sont signés avec une clé secrète (voir `.env`).
- Les routes critiques sont protégées par le middleware d’authentification.
- Les droits d’accès sont vérifiés avant chaque modification/suppression de tâche.

---

## Pour aller plus loin
- Ajoutez des tests automatisés.
- Ajoutez la pagination sur la liste des tâches.
- Ajoutez la gestion des rôles (admin, user, etc).

---

## Auteur
- Projet réalisé par Bachir-Uchiwa
