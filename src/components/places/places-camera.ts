export type Position = { lat: number; lng: number };
export type Bounds = { north: number; south: number; west: number; east: number };
export type Padding = { top: number; right: number; bottom: number; left: number };
export type Pixel = { x: number; y: number };
export type Camera = { center: Position; zoom: number };

export const worldSize = 256;

export function project({ lat, lng }: Position): Pixel {
  const latitude = Math.max(-85.05112878, Math.min(85.05112878, lat));
  return {
    x: ((lng + 180) % 360 + 360) % 360 / 360 * worldSize,
    y: (0.5 - Math.asinh(Math.tan(latitude * Math.PI / 180)) / (2 * Math.PI)) * worldSize,
  };
}

export function unproject({ x, y }: Pixel): Position {
  const wrappedX = ((x % worldSize) + worldSize) % worldSize;
  const boundedY = Math.max(0, Math.min(worldSize, y));
  return {
    lat: Math.atan(Math.sinh(Math.PI * (1 - 2 * boundedY / worldSize))) * 180 / Math.PI,
    lng: wrappedX / worldSize * 360 - 180,
  };
}

export function cameraForBounds(
  { north, south, west, east }: Bounds, { width, height }: { width: number; height: number },
  padding: Padding, minZoom: number, maxZoom: number,
): Camera {
  const northwest = project({ lat: north, lng: west });
  const southeast = project({ lat: south, lng: east });
  const spanX = southeast.x - northwest.x + (east < west ? worldSize : 0);
  const spanY = southeast.y - northwest.y;
  const availableWidth = Math.max(1, width - padding.left - padding.right);
  const availableHeight = Math.max(1, height - padding.top - padding.bottom);
  const fitZoom = Math.floor(Math.log2(Math.min(availableWidth / spanX, availableHeight / spanY)));
  const zoom = Math.max(minZoom, Math.min(maxZoom, fitZoom));
  const scale = 2 ** zoom;
  return {
    center: unproject({
      x: northwest.x + spanX / 2 + (padding.right - padding.left) / (2 * scale),
      y: northwest.y + spanY / 2 + (padding.bottom - padding.top) / (2 * scale),
    }),
    zoom,
  };
}

export function interpolateCamera(start: Camera, end: Camera, progress: number): Camera {
  const from = project(start.center);
  const to = project(end.center);
  const dx = (to.x - from.x + 1.5 * worldSize) % worldSize - worldSize / 2;
  const ease = progress ** 2 * (3 - 2 * progress);
  // Lead with the pan so a long move reaches the destination before the close-up.
  const travel = end.zoom > start.zoom ? 1 - (1 - ease) ** 3 : ease;
  return {
    center: unproject({ x: from.x + dx * travel, y: from.y + (to.y - from.y) * travel }),
    zoom: start.zoom + (end.zoom - start.zoom) * ease,
  };
}

export function zoomAtPoint(camera: Camera, zoom: number, offset: Pixel): Camera {
  const center = project(camera.center);
  const scaleChange = 2 ** -camera.zoom - 2 ** -zoom;
  return {
    center: unproject({ x: center.x + offset.x * scaleChange, y: center.y + offset.y * scaleChange }),
    zoom,
  };
}
