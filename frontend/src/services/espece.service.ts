import api from "./api";
import type { Espece } from "../types/espece";

type NouvelleEspece = Omit<Espece, "id_espece">;

export async function getEspeces(): Promise<Espece[]> {
  const response = await api.get<{ data: Espece[] }>("/especes");
  return response.data.data;
}

export async function createEspece(espece: NouvelleEspece) {
  return api.post("/especes", espece);
}

export async function updateEspece(id: number, espece: NouvelleEspece) {
  return api.put(`/especes/${id}`, espece);
}

export async function deleteEspece(id: number) {
  return api.delete(`/especes/${id}`);
}
