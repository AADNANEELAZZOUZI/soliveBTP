# Solive : backlog

Définition de terminé : build OK, critères vérifiés, commit fait.

## E1 : Socle et sécurité

### US0.1 (J1, Haute) Analyse et conception
En tant que développeur, je veux un modèle validé pour coder sans ambiguïté.
- Subtasks : analyser le brief ; diagrammes ; backlog
- Critères : RM-01 à RM-05 documentées ; ambiguïtés tranchées

### US1.1 (J2, Haute) Initialisation
En tant que développeur, je veux un projet NestJS strict et modulaire.
- Subtasks : Node et NestJS ; strict ; modules ; enums et interfaces ;
  ApiResponse et PaginatedResponse ; MongoDB ; seed des utilisateurs
- Critères : build réussi ; aucun any ; seed exécutable

### US1.2 (J3, Haute) Connexion
En tant qu'utilisateur, je veux me connecter pour accéder à mon espace.
- Subtasks : schéma User ; hachage ; LoginDto ; ValidationPipe ; JWT ; login ; me
- Critères : identifiants valides = 200 + JWT (sub, email, role) ; invalides = 401 ;
  aucun mot de passe ni hash dans les réponses

### US1.3 (J4, Haute) Contrôle d'accès
En tant qu'admin, je veux protéger les routes selon les rôles et gérer les comptes.
- Subtasks : JwtAuthGuard ; @Roles() ; RolesGuard ; routes users ; CORS
- Critères : sans token = 401 ; rôle insuffisant = 403 ; origine CORS lue de FRONTEND_URL

## E2 : Chantiers et lots

### US2.1 (J5, Haute) Gestion des chantiers
En tant que conducteur, je veux gérer les chantiers et affecter un chef.
- Subtasks : schéma ; repository ; service ; controller ; DTO ; pagination ; filtres
- Critères : création = 201 ; champ inconnu = 400 ; chef = 403 en écriture ;
  le chef ne liste et ne lit que ses chantiers ; filtres statut, ville, affectation

### US2.2 (J6, Haute) Lots et avancement
En tant que conducteur, je veux découper un chantier en lots et suivre l'avancement.
- Subtasks : schéma ; DTO ; routes ; calcul ; ParseObjectIdPipe
- Critères : 101 ou -1 = 400 ; lots 20, 50, 80 = 50 ; identifiant mal formé = 400

### US2.3 (J7, Moyenne) Traçabilité et santé
En tant qu'exploitant, je veux des réponses uniformes, des logs et un health check.
- Subtasks : LoggingInterceptor ; TransformResponseInterceptor ; /api/health
- Critères : succès au format ApiResponse ; log avec méthode, URL, durée ; health = 200

## E3 : Terrain et qualité

### US3.1 (J8, Haute) Rapports journaliers
En tant que chef affecté, je veux saisir un rapport pour informer le conducteur.
- Subtasks : schéma ; DTO ; affectation ; statut ; derniers rapports dans le détail
- Critères : valide = 201 ; chef non affecté = 403 ; chantier TERMINE = 409 ;
  rien n'est écrit après un refus

### US3.2 (J9, Haute) Non-conformités
En tant que chef affecté, je veux déclarer une non-conformité pour qu'elle soit traitée.
- Subtasks : schéma ; déclaration ; gravité ; transitions ; clôture
- Critères : déclaration = 201 ; clôture par un chef = 403 ; sans commentaire = 400 ;
  déjà clôturée = 409

### US3.3 (J10, Haute) Tests et livraison
En tant qu'évaluateur, je veux vérifier et reprendre le projet.
- Subtasks : tests services, guards, pipe ; e2e ; Swagger ; README ; .env.example ;
  seed complet (utilisateurs, 3 chantiers, lots, incidents)
- Critères : lint, test, test:e2e et build réussis