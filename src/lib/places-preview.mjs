import { readFileSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const directory = resolve('.places-preview');
const imageName = /^\d{2}(?:-\d{2})?(?:-pin)?\.(?:webp|jpg)$/;

export function readPreviewPlaces() {
  if (!import.meta.env.DEV) return [];
  try {
    return JSON.parse(readFileSync(resolve(directory, 'places.json'), 'utf8'));
  } catch (error) {
    if (error?.code === 'ENOENT') return [];
    throw error;
  }
}

export async function listPreviewImages() {
  if (!import.meta.env.DEV) return [];
  try {
    return (await readdir(directory)).filter((file) => imageName.test(file));
  } catch (error) {
    if (error?.code === 'ENOENT') return [];
    throw error;
  }
}

/** @param {string} name */
export async function readPreviewImage(name) {
  if (!import.meta.env.DEV || !imageName.test(name)) return null;
  return new Uint8Array(await readFile(resolve(directory, name)));
}
