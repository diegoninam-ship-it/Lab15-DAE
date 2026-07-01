import { describe, it, expect } from "vitest";
import { getPosterUrl, getBackdropUrl } from "./image-utils";

describe("image-utils", () => {
  it("construye la URL del poster con path válido", () => {
    const url = getPosterUrl("/abc123.jpg");
    expect(url).toContain("/w500/abc123.jpg");
  });

  it("construye la URL del poster con tamaño personalizado", () => {
    const url = getPosterUrl("/abc123.jpg", "w154");
    expect(url).toContain("/w154/abc123.jpg");
  });

  it("retorna placeholder si el path es null", () => {
    const url = getPosterUrl(null);
    expect(url).toContain("placehold.co");
  });

  it("construye la URL del backdrop correctamente", () => {
    const url = getBackdropUrl("/xyz789.jpg");
    expect(url).toContain("/w1280/xyz789.jpg");
  });

  it("retorna placeholder de backdrop si el path es null", () => {
    const url = getBackdropUrl(null);
    expect(url).toContain("placehold.co");
  });
});