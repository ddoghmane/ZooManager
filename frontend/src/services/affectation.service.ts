import api from "./api";
import type { Affectation } from "../types/affectation";

type NouvelleAffectation = Omit<Affectation, "id_affectation" | "nom_animal" | "nom_habitat">;

export async function getAffectations(): Promise<Affectation[]> {
  const response = await api.get<{ data: Affectation[] }>("/affectations");
  return response.data.data;
}

export async function createAffectation(affectation: NouvelleAffectation) {
  return api.post("/affectations", affectation);
}

export async function updateAffectation(id: number, affectation: NouvelleAffectation) {
  return api.put(`/affectations/${id}`, affectation);
}

export async function deleteAffectation(id: number) {
  return api.delete(`/affectations/${id}`);
}
