import api from "./api";
import type { Animal } from "../types/animal";

type NouvelAnimal = Omit<Animal, "id_animal" | "nom_commun" | "nom_scientifique">;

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
