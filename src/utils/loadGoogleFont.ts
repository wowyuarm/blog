import { readFile } from "node:fs/promises";
import path from "node:path";

type FontEntry = {
  name: string;
  data: ArrayBuffer;
  weight: number;
  style: string;
};

let cachedFontsPromise: Promise<FontEntry[]> | null = null;

async function readLocalFont(filename: string): Promise<ArrayBuffer> {
  const fontPath = path.resolve(process.cwd(), "public/assets/fonts", filename);
  const buf = await readFile(fontPath);
  return Uint8Array.from(buf).buffer;
}

async function loadGoogleFonts(): Promise<FontEntry[]> {
  if (!cachedFontsPromise) {
    cachedFontsPromise = Promise.all([
      readLocalFont("Inter_18pt-Regular.ttf").then(data => ({
        name: "Inter",
        data,
        weight: 400,
        style: "normal",
      })),
      readLocalFont("Inter_24pt-SemiBold.ttf").then(data => ({
        name: "Inter",
        data,
        weight: 700,
        style: "normal",
      })),
    ]);
  }

  return cachedFontsPromise;
}

export default loadGoogleFonts;
