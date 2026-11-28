import api from "./api";
import type { Observation } from "../types/observation";

type NouvelleObservation = Omit<Observation, "id_observation" | "nom_animal" | "libelle_comportement">;

export async function getObservations(): Promise<Observation[]> {
  const response = await api.get<{ data: Observation[] }>("/observations");
  return response.data.data;
}

export async function createObservation(observation: NouvelleObservation) {
  return api.post("/observations", observation);
}

export async function updateObservation(id: number, observation: NouvelleObservation) {
  return api.put(`/observations/${id}`, observation);
}

export async function deleteObservation(id: number) {
  return api.delete(`/observations/${id}`);
}
