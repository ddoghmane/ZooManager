import api from "./api";
import type { Mesure } from "../types/mesure";

type NouvelleMesure = Omit<Mesure, "id_mesure" | "nom_habitat" | "libelle_facteur">;

export async function getMesures(): Promise<Mesure[]> {
  const response = await api.get<{ data: Mesure[] }>("/mesures");
  return response.data.data;
}

export async function createMesure(mesure: NouvelleMesure) {
  return api.post("/mesures", mesure);
}

export async function updateMesure(id: number, mesure: NouvelleMesure) {
  return api.put(`/mesures/${id}`, mesure);
}

export async function deleteMesure(id: number) {
  return api.delete(`/mesures/${id}`);
}
