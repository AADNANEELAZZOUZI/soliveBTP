import type { EtatNonConformite } from './etat-non-conformite.enum';
import type { Gravite } from './gravite.enum';

export interface NonConformite {
  id: string;
  chantierId: string;
  auteurId: string;
  description: string;
  gravite: Gravite;
  etat: EtatNonConformite;
  commentaireCloture?: string;
  clotureParId?: string;
  clotureLe?: Date;
}