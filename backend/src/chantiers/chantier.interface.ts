import type { StatutChantier } from './statut-chantier.enum';

export interface Chantier {
  id: string;
  nom: string;
  ville: string;
  statut: StatutChantier;
  dateDebut: Date;
  dateFinPrevue: Date;
  chefId?: string;
}