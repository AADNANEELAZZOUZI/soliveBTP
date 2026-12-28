# Solive : conception

## Diagramme de domaine
```mermaid
classDiagram
    User "0..1" --> "0..*" Chantier : chef affecté
    Chantier "1" *-- "0..*" LotTechnique : contient
    Chantier "1" *-- "0..*" RapportJournalier : reçoit
    Chantier "1" *-- "0..*" NonConformite : concerne
    User "1" --> "0..*" RapportJournalier : rédige
    User "1" --> "0..*" NonConformite : déclare
    User "0..1" --> "0..*" NonConformite : clôture
```

## États d'une non-conformité
```mermaid
stateDiagram-v2
    [*] --> OUVERTE
    OUVERTE --> EN_CORRECTION
    OUVERTE --> CLOTUREE
    EN_CORRECTION --> CLOTUREE
    CLOTUREE --> [*]
```

## Couches
Controller (HTTP) -> Service (règles) -> Repository (persistance) -> MongoDB

## Dépendances entre modules
ChantiersDataModule regroupe le schéma Chantier, son repository et la vérification
d'affectation. Il évite les dépendances circulaires.

```mermaid
flowchart TD
    Auth[AuthModule] --> Users[UsersModule]
    Chantiers[ChantiersModule] --> Data[ChantiersDataModule]
    Chantiers --> Lots[LotsModule]
    Chantiers --> Rapports[RapportsModule]
    Lots --> Data
    Rapports --> Data
    Incidents[IncidentsModule] --> Data
```

## Flux principal : saisie d'un rapport
```mermaid
sequenceDiagram
    participant C as Client
    participant G as Guards
    participant Ct as RapportsController
    participant S as RapportsService
    participant DB as Repositories
    C->>G: POST /api/chantiers/:id/rapports + JWT
    G->>Ct: utilisateur et rôle valides (sinon 401 ou 403)
    Ct->>S: DTO validé (sinon 400)
    S->>DB: chercher le chantier
    DB-->>S: chantier (sinon 404)
    S->>S: affectation (403) puis statut TERMINE (409)
    S->>DB: enregistrer le rapport
    S-->>C: 201
```