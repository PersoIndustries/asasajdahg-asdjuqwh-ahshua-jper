import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type Credito = { slug: string; local: string; license: string; license_url: string; source: string; author: string };

const creditos = JSON.parse(readFileSync("public/media/catalogo/creditos.json", "utf8")) as Credito[];

describe("catalogue photograph files and licences", () => {
  it("stores real WebP files in the project, not CDN pointers", () => {
    expect(creditos.length).toBeGreaterThan(0);
    for (const credito of creditos) {
      expect(credito.local).toBe(`/media/catalogo/${credito.slug}.webp`);
      const file = readFileSync(`public${credito.local}`);
      expect(file.subarray(0, 4).toString()).toBe("RIFF");
      expect(file.subarray(8, 12).toString()).toBe("WEBP");
    }
  });

  it("keeps a commercial-use licence and source for every new photograph", () => {
    for (const credito of creditos) {
      expect(credito.license).toMatch(/^(CC BY(?:-SA)? [\d.]+|CC0|Public domain|PD)$/);
      expect(credito.license_url).toMatch(/^https:\/\//);
      expect(credito.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(credito.author.trim().length).toBeGreaterThan(0);
    }
  });
});