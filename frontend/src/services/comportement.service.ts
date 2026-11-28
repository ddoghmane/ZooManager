import api from "./api";
import type { Comportement } from "../types/comportement";

type NouveauComportement = Omit<Comportement, "id_comportement">;

export async function getComportements(): Promise<Comportement[]> {
  const response = await api.get<{ data: Comportement[] }>("/comportements");
  return response.data.data;
}

export async function createComportement(comportement: NouveauComportement) {
  return api.post("/comportements", comportement);
}

export async function updateComportement(id: number, comportement: NouveauComportement) {
  return api.put(`/comportements/${id}`, comportement);
}

export async function deleteComportement(id: number) {
  return api.delete(`/comportements/${id}`);
}
