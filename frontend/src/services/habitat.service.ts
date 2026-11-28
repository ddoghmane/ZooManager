import api from "./api";
import type { Habitat } from "../types/habitat";

type NouvelHabitat = Omit<Habitat, "id_habitat">;

export async function getHabitats(): Promise<Habitat[]> {
  const response = await api.get<{ data: Habitat[] }>("/habitats");
  return response.data.data;
}

export async function createHabitat(habitat: NouvelHabitat) {
  return api.post("/habitats", habitat);
}

export async function updateHabitat(id: number, habitat: NouvelHabitat) {
  return api.put(`/habitats/${id}`, habitat);
}

export async function deleteHabitat(id: number) {
  return api.delete(`/habitats/${id}`);
}
