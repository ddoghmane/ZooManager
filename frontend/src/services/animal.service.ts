
import api from "./api";
import type { Animal } from "../types/animal";

export interface NouvelAnimal {
  nom: string;
  sexe?: string | null;
  date_de_naissance?: string | null;
  date_arrivee?: string | null;
  origine?: string | null;
  statut: string;
  description_individuelle?: string | null;
  visible_visiteurs?: number;
  id_espece: number;
}

export async function getAnimaux(): Promise<Animal[]> {
  const response = await api.get<{ data: Animal[] }>("/animaux");
  return response.data.data;
}

export async function createAnimal(animal: NouvelAnimal) {
  return api.post("/animaux", animal);
}

export async function updateAnimal(id: number, animal: NouvelAnimal) {
  return api.put(`/animaux/${id}`, animal);
}

export async function deleteAnimal(id: number) {
  return api.delete(`/animaux/${id}`);
}

