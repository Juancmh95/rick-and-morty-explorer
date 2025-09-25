import axios from "axios";

export const http = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
  headers: { "Content-Type": "application/json" },
});

export const rm = {
  characters: (page = 1, q = {}) =>
    http.get("/character", { params: { page, ...q } }).then(r => r.data),
  characterById: (id) =>
    http.get(`/character/${id}`).then(r => r.data),
  // por si luego agregas:
  episodes: (page = 1, name) =>
    http.get("/episode", { params: { page, name } }).then(r => r.data),
  locations: (page = 1, name) =>
    http.get("/location", { params: { page, name } }).then(r => r.data),
};
