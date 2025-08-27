export interface Campagne {
  id: number;
  nom: string;
  tags: string[];
  partages: { total: number; attente: number };
  clics: number;
  contacts: number;
  avatar?: string;
  dateCreation: string;
}
