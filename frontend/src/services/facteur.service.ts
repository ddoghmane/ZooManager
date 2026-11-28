import api from "./api";
import type { Facteur } from "../types/facteur";

type NouveauFacteur = Omit<Facteur, "id_facteur">;

export async function getFacteurs(): Promise<Facteur[]> {
  const response = await api.get<{ data: Facteur[] }>("/facteurs");
  return response.data.data;
}

export async function createFacteur(facteur: NouveauFacteur) {
  return api.post("/facteurs", facteur);
}

export async function updateFacteur(id: number, facteur: NouveauFacteur) {
  return api.put(`/facteurs/${id}`, facteur);
}

export async function deleteFacteur(id: number) {
  return api.delete(`/facteurs/${id}`);
}
