import { describe, expect, it } from "vitest";
import { plantToRow } from "./cms";
import type { Plant } from "./mock-data";

const plantaLocal: Plant = {
  id: "tomate",
  nombre: "Tomate",
  categoria: "hortícola",
  imagen: "/media/catalogo/tomate.webp",
  descripcion: "Ficha de tomate",
  curiosidades: "",
  enfermedades: [],
  temporada: "Mayo – Septiembre",
};

describe("imágenes locales del CMS", () => {
  it("conserva la ruta del hosting al guardar una planta", () => {
    expect(plantToRow(plantaLocal).imagen_url).toBe("/media/catalogo/tomate.webp");
  });
});
