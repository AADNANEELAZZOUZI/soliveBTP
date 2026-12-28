# Solive : analyse (Partie 1, backend)

## Besoin
Centraliser le suivi des chantiers BTP (lots, avancement, rapports, non-conformités),
aujourd'hui dispersé entre fichiers et messagerie.

## Acteurs
| Acteur | Responsabilités |
|---|---|
| ADMIN | Gère les comptes et les rôles, accède à tous les chantiers |
| CONDUCTEUR | Crée les chantiers et les lots, affecte les chefs, clôture les non-conformités |
| CHEF_CHANTIER | Consulte ses chantiers, saisit les rapports, déclare les non-conformités |

## Entités
| Entité | Attributs principaux |
|---|---|
| User | nom, email (unique), passwordHash, role |
| Chantier | nom, ville, statut, dateDebut, dateFinPrevue, chefId (optionnel) |
| LotTechnique | chantierId, nom, budgetPrevu, avancement (0 à 100) |
| RapportJournalier | chantierId, auteurId, date, meteo, effectif, commentaire, avancement |
| NonConformite | chantierId, auteurId, description, gravite, etat, commentaireCloture, clotureParId, clotureLe |

## Énumérations
- Role : ADMIN, CONDUCTEUR, CHEF_CHANTIER
- StatutChantier : PLANIFIE, EN_COURS, SUSPENDU, TERMINE
- Gravite : FAIBLE, MOYENNE, CRITIQUE
- EtatNonConformite : OUVERTE, EN_CORRECTION, CLOTUREE

## Règles métier
| Règle | Énoncé | Où la vérifier |
|---|---|---|
| RM-01 | Le chef ne voit que ses chantiers (liste et détail) | Service |
| RM-02 | Création et modification : conducteur ou admin ; le chef ne supprime pas | RolesGuard |
| RM-03 | Lot rattaché à un chantier, avancement 0 à 100, avancement global calculé | DTO, schéma, service |
| RM-04 | Rapport par le conducteur ou le chef affecté ; refusé si TERMINE | RolesGuard, service |
| RM-05 | Déclaration par le conducteur ou le chef affecté ; clôture par conducteur ou admin avec commentaire | RolesGuard, service, DTO |

## Contrat d'API
| Méthode | Route | Rôles | Origine |
|---|---|---|---|
| POST | /api/auth/login | Public | Brief |
| GET | /api/auth/me | Authentifié | Brief |
| GET | /api/chantiers | Tous (chef : les siens) | Brief |
| POST | /api/chantiers | Conducteur, Admin | Brief |
| GET | /api/chantiers/:id | Chef affecté, Conducteur, Admin | Brief |
| PATCH | /api/chantiers/:id | Conducteur, Admin | Brief |
| POST | /api/chantiers/:id/rapports | Chef affecté, Conducteur | Brief |
| POST | /api/chantiers/:id/incidents | Chef affecté, Conducteur | Brief |
| PATCH | /api/incidents/:id/cloturer | Conducteur, Admin | Brief |
| GET | /api/health | Public | Brief |
| DELETE | /api/chantiers/:id | Conducteur, Admin | Proposition |
| POST | /api/chantiers/:id/lots | Conducteur, Admin | Proposition |
| PATCH, DELETE | /api/lots/:id | Conducteur, Admin | Proposition |
| PATCH | /api/incidents/:id/corriger | Chef affecté, Conducteur, Admin | Proposition |
| GET, POST | /api/users | Admin | Proposition |
| PATCH | /api/users/:id | Admin | Proposition |

## Ambiguïtés et décisions proposées
| # | Question | Proposition |
|---|---|---|
| A1 | L'admin peut-il créer un rapport ou un incident ? | Non (403), le contrat cite seulement chef affecté et conducteur |
| A2 | Le conducteur voit-il tous les chantiers ? | Oui |
| A3 | Combien de chefs par chantier ? | Zéro ou un ; un chef peut avoir plusieurs chantiers |
| A4 | Formule de l'avancement global ? | Moyenne simple des lots, arrondie ; 0 sans lot |
| A5 | L'avancement d'un rapport modifie-t-il les lots ? | Non, il est informatif |
| A6 | Transitions d'une non-conformité ? | OUVERTE vers EN_CORRECTION ou CLOTUREE ; EN_CORRECTION vers CLOTUREE ; CLOTUREE est définitif |
| A7 | Incident sur un chantier TERMINE ? | Autorisé, seul le rapport est interdit par le brief |
| A8 | Code HTTP d'un refus lié à l'état ? | 409 Conflict |
| A9 | Suppression d'un chantier avec historique ? | Refusée (409) s'il a des rapports ou incidents ; sinon ses lots sont supprimés aussi |
| A10 | Chantier inexistant ou non affecté ? | Inexistant : 404 ; non affecté : 403 |