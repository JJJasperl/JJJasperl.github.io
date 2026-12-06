import type { TravelMarker, TravelPhoto } from './PlacesMap';
import { project, worldSize, type Pixel, type Position } from './places-camera';

export type MapPoint = Position & {
  id: string;
  place: TravelMarker;
  photo?: TravelPhoto;
  thumbnail?: string;
  approximate: boolean;
};

type MapCluster = {
  id: string;
  position: Position;
  members: MapPoint[];
  thumbnail?: string;
  splitZoom: number;
};

function wrapLongitude(lng: number) {
  return lng === 180 ? -180 : lng;
}

export function boundsForPoints(points: readonly Position[]) {
  if (!points.length) throw new RangeError('Map bounds require at least one point.');
  const longitudes = points.map(({ lng }) => wrapLongitude(lng)).sort((a, b) => a - b);
  const latitudes = points.map(({ lat }) => lat);
  let largestGap = -1;
  let gapIndex = 0;
  for (let index = 0; index < longitudes.length; index++) {
    const next = longitudes[index + 1] ?? longitudes[0] + 360;
    const gap = next - longitudes[index];
    if (gap > largestGap) {
      largestGap = gap;
      gapIndex = index;
    }
  }
  return {
    north: Math.max(...latitudes),
    south: Math.min(...latitudes),
    west: longitudes[(gapIndex + 1) % longitudes.length],
    east: longitudes[gapIndex],
  };
}

function hasCoordinates(photo: TravelPhoto): photo is TravelPhoto & Position {
  return typeof photo.lat === 'number' && Math.abs(photo.lat) <= 90
    && typeof photo.lng === 'number' && Math.abs(photo.lng) <= 180;
}

export function coverThumbnail(place: TravelMarker) {
  return place.cover?.thumbnail ?? place.thumbnail ?? place.cover?.src;
}

export function buildMapPoints(places: readonly TravelMarker[]): MapPoint[] {
  return places.flatMap<MapPoint>((place) => {
    const photos = place.photos ?? [];
    const album = place.cover ? [place.cover, ...photos] : photos;
    const geotagged = [...new Map(album.filter(hasCoordinates).map((photo) => [photo.src, photo])).values()];
    if (!geotagged.length) {
      if (place.lat === undefined || place.lng === undefined) return [];
      // Photos missing coordinates stay in the album. The place can still have one approximate pin.
      return [{
        id: JSON.stringify([place.name]),
        lat: place.lat,
        lng: place.lng,
        place,
        photo: place.cover,
        thumbnail: coverThumbnail(place),
        approximate: true,
      }];
    }
    return geotagged.map((photo) => ({
      id: JSON.stringify([place.name, photo.src]),
      lat: photo.lat,
      lng: photo.lng,
      place,
      photo,
      thumbnail: photo.thumbnail ?? (photo.src === place.cover?.src ? coverThumbnail(place) : photo.src),
      approximate: false,
    }));
  });
}

type ProjectedPoint = Pixel & { point: MapPoint };
type ClusterNode = Pixel & { cluster: MapCluster; points: ProjectedPoint[] };

function distanceSquared(a: Pixel, b: Pixel) {
  const dx = Math.abs(a.x - b.x);
  return Math.min(dx, worldSize - dx) ** 2 + (a.y - b.y) ** 2;
}

function hash(value: string) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index++) {
    result = Math.imul(result ^ value.charCodeAt(index), 16777619);
  }
  return result >>> 0;
}

function clusterThumbnail(members: MapPoint[], placeSizes: Map<TravelMarker, number>, key: string) {
  const placeCounts = new Map<TravelMarker, number>();
  const covers = new Map<string, string>();
  for (const { place, thumbnail, photo } of members) {
    placeCounts.set(place, (placeCounts.get(place) ?? 0) + 1);
    if (thumbnail && photo?.src === place.cover?.src) covers.set(place.name, thumbnail);
  }
  for (const [place, count] of placeCounts) {
    const thumbnail = coverThumbnail(place);
    if (thumbnail && count === placeSizes.get(place) && (!place.cover || !hasCoordinates(place.cover))) {
      covers.set(place.name, thumbnail);
    }
  }

  const candidates = covers.size > 0
    ? covers
    : new Map(members.flatMap((point) => point.thumbnail ? [[point.id, point.thumbnail]] : []));
  let chosen: string | undefined;
  let score = Infinity;
  for (const [id, thumbnail] of candidates) {
    const candidateScore = hash(`${key}\n${id}`);
    if (candidateScore < score) {
      chosen = thumbnail;
      score = candidateScore;
    }
  }
  return chosen;
}

function clusterAnchor(points: ProjectedPoint[]) {
  const origin = points[0].x;
  // Average across the shorter wrapped distance, then keep the icon on a real member's location.
  const offset = (x: number) => (x - origin + 1.5 * worldSize) % worldSize - worldSize / 2;
  const mean = {
    x: (origin + points.reduce((sum, point) => sum + offset(point.x), 0) / points.length + worldSize) % worldSize,
    y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
  };
  return points.reduce((nearest, point) =>
    distanceSquared(point, mean) < distanceSquared(nearest, mean) ? point : nearest);
}

export function prepareClustering(points: readonly MapPoint[], spacingPx = 58) {
  const placeSizes = new Map<TravelMarker, number>();
  const leaves: ClusterNode[] = [...points].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0).map((point) => {
    placeSizes.set(point.place, (placeSizes.get(point.place) ?? 0) + 1);
    const pixel = project(point);
    return {
      ...pixel,
      points: [{ ...pixel, point }],
      cluster: {
        id: point.id,
        position: { lat: point.lat, lng: point.lng },
        members: [point],
        thumbnail: point.thumbnail,
        splitZoom: Infinity,
      },
    };
  });
  const work = [...leaves];
  const merges: { left: ClusterNode; right: ClusterNode; node: ClusterNode; distance: number }[] = [];
  let mergeDistance = 0;
  // Merge nearest anchors once. Every zoom reuses this hierarchy, so a finer zoom can only split groups.
  while (work.length > 1) {
    let closest = Infinity;
    let leftIndex = 0;
    let rightIndex = 1;
    for (let left = 0; left < work.length; left++) {
      for (let right = left + 1; right < work.length; right++) {
        const distance = distanceSquared(work[left], work[right]);
        if (distance < closest) {
          closest = distance;
          leftIndex = left;
          rightIndex = right;
        }
      }
    }
    mergeDistance = Math.max(mergeDistance, Math.sqrt(closest));
    const [right] = work.splice(rightIndex, 1);
    const [left] = work.splice(leftIndex, 1);
    const children = [...left.points, ...right.points];
    const members = children.map(({ point }) => point);
    const id = members.map((point) => point.id).sort().join('\n');
    const anchor = clusterAnchor(children);
    const node = {
      x: anchor.x,
      y: anchor.y,
      points: children,
      cluster: {
        id,
        position: { lat: anchor.point.lat, lng: anchor.point.lng },
        members,
        thumbnail: clusterThumbnail(members, placeSizes, id),
        splitZoom: Math.ceil(Math.log2(spacingPx / mergeDistance)),
      },
    };
    work.push(node);
    merges.push({ left, right, node, distance: mergeDistance });
  }
  return (zoom: number): MapCluster[] => {
    const maxDistance = spacingPx / 2 ** zoom;
    const visible = new Set(leaves);
    for (const { left, right, node, distance } of merges) {
      if (distance >= maxDistance) break;
      visible.delete(left);
      visible.delete(right);
      visible.add(node);
    }
    return [...visible].map(({ cluster }) => cluster);
  };
}
