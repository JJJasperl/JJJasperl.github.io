import type { APIRoute, GetStaticPaths } from 'astro';
import { listPreviewImages, readPreviewImage } from '../../lib/places-preview.mjs';

export const getStaticPaths: GetStaticPaths = async () => {
  const files = await listPreviewImages();
  return files.map((file: string) => ({ params: { image: file } }));
};

export const GET: APIRoute = async ({ params }) => {
  const filename = params.image ?? '';
  const image = await readPreviewImage(filename);
  if (!image) return new Response(null, { status: 404 });
  return new Response(image, {
    headers: { 'Content-Type': filename.endsWith('.jpg') ? 'image/jpeg' : 'image/webp' },
  });
};
