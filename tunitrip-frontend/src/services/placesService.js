import { API_URL } from "../config";

export async function getAllPlaces(search = "") {
  let url = `${API_URL}/places`;
  if (search) url += `?search=${search}`;
  const res = await fetch(url);
  return await res.json();
}

export async function getPlace(id) {
  const res = await fetch(`${API_URL}/places/${id}`);
  return await res.json();
}

export async function getRecommendations(id) {
  const res = await fetch(`${API_URL}/places/${id}/recommendations`);
  return await res.json();
}
