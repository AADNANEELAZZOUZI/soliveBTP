export interface RapportJournalier {
  id: string;
  chantierId: string;
  auteurId: string;
  date: Date;
  meteo: string;
  effectif: number;
  commentaire: string;
  avancement: number;
}