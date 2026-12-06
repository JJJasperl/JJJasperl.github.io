import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { cameraForBounds, interpolateCamera, zoomAtPoint, type Bounds, type Camera, type Padding, type Pixel, type Position } from './places-camera';
import { boundsForPoints, buildMapPoints, coverThumbnail, prepareClustering, type MapPoint } from './places-clustering';

type Listener = { remove(): void };
export type TravelPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  lat?: number;
  lng?: number;
  thumbnail?: string;
};
export type TravelMarker = (Position | { lat?: undefined; lng?: undefined }) & {
  name: string;
  region?: string;
  note?: string;
  cover?: TravelPhoto;
  thumbnail?: string;
  photos?: TravelPhoto[];
  album?: string;
};
type MapView = {
  getCenter(): { toJSON(): Position } | undefined;
  moveCamera(camera: Camera): void;
  setCenter(position: Position): void;
  panBy(x: number, y: number): void;
  fitBounds(bounds: Bounds, padding: number | Padding): void;
  setZoom(zoom: number): void;
  getZoom(): number | undefined;
  setOptions(options: Record<string, unknown>): void;
  addListener(event: string, callback: () => void): Listener;
};
type Marker = HTMLElement & { map: MapView | null };
type MapOverlay = {
  onAdd(): void;
  onRemove(): void;
  draw(): void;
  setMap(map: MapView | null): void;
  getProjection(): {
    fromLatLngToContainerPixel(position: object): Pixel | null;
    fromContainerPixelToLatLng(pixel: Pixel): { toJSON(): Position } | null;
  };
};
type MapsAPI = {
  Map: new (element: HTMLElement, options: Record<string, unknown>) => MapView;
  OverlayView: new () => MapOverlay;
  LatLng: new (position: Position) => object;
  Point: new (x: number, y: number) => Pixel;
  importLibrary(name: string): Promise<{ AdvancedMarkerElement: new (options: Record<string, unknown>) => Marker }>;
};
type MapsWindow = Window & { google?: { maps: MapsAPI }; initPlacesMap?: () => void; gm_authFailure?: () => void };
let mapsPromise: Promise<MapsAPI> | undefined;

function loadMaps(key: string): Promise<MapsAPI> {
  const host = window as MapsWindow;
  if (host.google?.maps) return Promise.resolve(host.google.maps);
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timer = window.setTimeout(() => reject(new Error('Map loading timed out.')), 20000);
    host.initPlacesMap = () => {
      clearTimeout(timer);
      if (host.google?.maps) resolve(host.google.maps);
    };
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=initPlacesMap&v=weekly`;
    script.async = true;
    script.onerror = () => { clearTimeout(timer); reject(new Error('Map connection failed.')); };
    document.head.append(script);
  });
  return mapsPromise;
}

const samples: TravelMarker[] = [
  { name: 'Sensō-ji', lat: 35.7148, lng: 139.7967 },
  { name: 'Tokyo Tower', lat: 35.6586, lng: 139.7454 },
  { name: 'Meiji Jingū', lat: 35.6764, lng: 139.6993 },
  { name: 'Shibuya Crossing', lat: 35.6595, lng: 139.7005 },
];
const sampleViews = [
  { name: 'World', center: { lat: 25, lng: 130 }, zoom: 2 },
  { name: 'Japan', center: { lat: 36.8, lng: 138.2 }, zoom: 5 },
  { name: 'Tokyo', center: { lat: 35.687, lng: 139.749 }, zoom: 12 },
];

const regionalViews = [
  { name: 'North America', bounds: { north: 50, south: 18, west: -157, east: -73 } },
  { name: 'East Asia', bounds: { north: 36, south: 22, west: 107, east: 137 } },
];

type AlbumImage = { photo: TravelPhoto; place?: TravelMarker };
type Selection = ({
  place: TravelMarker;
  photo?: TravelPhoto;
  nearby?: { members: MapPoint[]; zoom?: number };
} | { cluster: MapPoint[] }) & { anchor: Position };
const maximumZoom = 20;

function journalPadding(area: DOMRect, viewer: DOMRect): Padding {
  const margin = 40;
  const padding = { top: margin, left: margin, right: margin, bottom: margin + 24 };
  if (area.width < 640) padding.bottom = area.bottom - viewer.top + margin;
  else padding.right = area.right - viewer.left + margin;
  return padding;
}

function PlaceAlbum({ images, activePhoto, onPhotoChange, showPlace, approximate, nearbyAction }: {
  images: AlbumImage[];
  activePhoto?: TravelPhoto;
  onPhotoChange(photo: TravelPhoto): void;
  showPlace: boolean;
  approximate: boolean;
  nearbyAction?: ReactNode;
}) {
  const index = Math.max(0, images.findIndex(({ photo }) => photo.src === activePhoto?.src));
  const strip = useRef<HTMLDivElement>(null);
  const current = images[index];
  const place = current.place;
  const showCaption = place && (showPlace || place.note || approximate);
  const step = (direction: number) => onPhotoChange(images[(index + direction + images.length) % images.length].photo);

  useLayoutEffect(() => {
    const rail = strip.current;
    const active = rail?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!rail || !active) return;
    const visible = rail.getBoundingClientRect();
    const thumbnail = active.getBoundingClientRect();
    if (thumbnail.left < visible.left) rail.scrollLeft += thumbnail.left - visible.left - 4;
    if (thumbnail.right > visible.right) rail.scrollLeft += thumbnail.right - visible.right + 4;
  }, [index]);

  return (
    <div className="places-album" role="group" aria-label="Photo album">
      <div className="places-journal-media">
        <img className="places-journal-cover" src={current.photo.src} alt={current.photo.alt}
          width={current.photo.width} height={current.photo.height} />
      </div>
      {(showCaption || nearbyAction) && (
        <div className="places-album-caption" tabIndex={place?.note ? 0 : undefined}>
          <div className="min-w-0 flex-1 py-2">
            {place && (showPlace || approximate) && <p className="font-medium">{place.name}
              {approximate && <span className="ml-2 font-normal text-ink/70 dark:text-cloud/70">Approximate location</span>}
            </p>}
            {place?.note && <p className="whitespace-pre-line">{place.note}</p>}
          </div>
          {nearbyAction}
        </div>
      )}
      {images.length > 1 && (
        <div className="places-album-controls" onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }}>
          <button className="places-album-arrow" type="button" onClick={() => step(-1)} aria-label="Previous photo" />
          <div ref={strip} className="places-filmstrip">
            {images.map(({ photo }, position) => (
              <button key={photo.src} className="places-filmstrip-photo" type="button" aria-pressed={position === index}
                aria-label={`Photo ${position + 1}: ${photo.alt}`} onClick={() => onPhotoChange(photo)}>
                <img src={photo.thumbnail ?? photo.src} alt="" width={96} height={96} loading="lazy" />
              </button>
            ))}
          </div>
          <button className="places-album-arrow is-next" type="button" onClick={() => step(1)} aria-label="Next photo" />
          <p role="status" className="sr-only">Photo {index + 1} of {images.length}</p>
        </div>
      )}
    </div>
  );
}

export default function PlacesMap({ apiKey, preview }: { apiKey: string; preview: TravelMarker[] }) {
  const canvas = useRef<HTMLDivElement>(null);
  const journal = useRef<HTMLElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const detailsHeading = useRef<HTMLHeadingElement>(null);
  const returnMarker = useRef<string | null>(null);
  const markersById = useRef(new Map<string, Marker>());
  const highlightPoint = useRef<((point: MapPoint | null) => void) | null>(null);
  const map = useRef<MapView | null>(null);
  const mapsApi = useRef<MapsAPI | null>(null);
  const flightFrame = useRef(0);
  const wheelFrame = useRef(0);
  const stopFlight = useCallback(() => {
    cancelAnimationFrame(flightFrame.current);
    flightFrame.current = 0;
  }, []);
  const stopWheelZoom = useCallback(() => {
    cancelAnimationFrame(wheelFrame.current);
    wheelFrame.current = 0;
  }, []);
  const stopCameraMotion = useCallback(() => {
    stopFlight();
    stopWheelZoom();
  }, [stopFlight, stopWheelZoom]);
  const isPreview = preview.length > 0;
  const minimumZoom = isPreview ? 1 : 2;
  const places = isPreview ? preview : samples;
  const points = useMemo(() => buildMapPoints(places), [places]);
  const travelViews = useMemo(() => [
    { name: 'All places', bounds: boundsForPoints(points) },
    ...regionalViews,
  ], [points]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error' | 'missing'>(apiKey ? 'loading' : 'missing');
  const [expanded, setExpanded] = useState(false);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [frame, setFrame] = useState<{ selection: Selection; photo: TravelPhoto; previousPoint: MapPoint | null } | null>(null);
  const selectedPlace = selection && 'place' in selection ? selection.place : null;
  const selectedPhoto = selection && 'photo' in selection ? selection.photo : undefined;
  const selectedCluster = selection && 'cluster' in selection ? selection.cluster : null;
  const albumPlaces = useMemo(() => selectedPlace
    ? [selectedPlace, ...(selectedPlace.album ? places.filter((place) => place !== selectedPlace && place.album === selectedPlace.album) : [])]
    : [], [selectedPlace, places]);
  const images: AlbumImage[] = selectedCluster
    ? selectedCluster.flatMap(({ photo, place }) => photo ? [{ photo, place }] : [])
    : albumPlaces.flatMap((place) => [place.cover, ...(place.photos ?? [])].flatMap((photo) => photo ? [{ photo, place }] : []));
  const hasJournal = images.length > 0;
  const albumBounds = useMemo(() => {
    const locations = selectedCluster ?? points.filter(({ place }) => albumPlaces.includes(place));
    if (!locations.length) return null;
    const bounds = boundsForPoints(locations);
    // Keep some neighborhood context even when every photo shares one set of coordinates.
    const middle = (bounds.north + bounds.south) / 2;
    return {
      ...bounds,
      north: Math.max(bounds.north, Math.min(90, middle + 0.025)),
      south: Math.min(bounds.south, Math.max(-90, middle - 0.025)),
    };
  }, [selectedCluster, points, albumPlaces]);
  const browsing = frame && frame.selection === selection ? frame : null;
  const activePhoto = browsing?.photo ?? selectedPhoto ?? images[0]?.photo;
  const activePlace = images.find(({ photo }) => photo.src === activePhoto?.src)?.place;
  const activePoint = useMemo(() => {
    if (!activePhoto || !activePlace) return null;
    const exact = points.find(({ photo }) => photo?.src === activePhoto.src);
    if (exact) return exact;
    const placePoint = points.find(({ place }) => place === activePlace);
    if (!placePoint) return null;
    return {
      ...placePoint,
      id: JSON.stringify([activePlace.name, activePhoto.src]),
      photo: activePhoto,
      thumbnail: activePhoto.thumbnail ?? activePhoto.src,
      approximate: true,
    };
  }, [activePhoto, activePlace, points]);

  useEffect(() => {
    if (status === 'ready') highlightPoint.current?.(activePoint);
  }, [activePoint, status]);

  useEffect(() => {
    if (selection && hasJournal) detailsHeading.current?.focus({ preventScroll: true });
  }, [selection, hasJournal]);

  useLayoutEffect(() => {
    const instance = map.current;
    const card = journal.current;
    const stage = canvas.current;
    if (status !== 'ready' || !instance || !card || !stage || !albumBounds) return;
    let opening = true;
    const resize = new ResizeObserver(() => {
      stopCameraMotion();
      const area = stage.getBoundingClientRect();
      const target = cameraForBounds(albumBounds, area, journalPadding(area, card.getBoundingClientRect()), minimumZoom, maximumZoom);
      const center = instance.getCenter()?.toJSON();
      const zoom = instance.getZoom();
      const animate = opening && center && zoom !== undefined
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      opening = false;
      if (!animate) {
        instance.moveCamera(target);
        return;
      }
      const start = { center, zoom };
      const startedAt = performance.now();
      const duration = Math.abs(zoom - target.zoom) > 3 ? 620 : 440;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        instance.moveCamera(progress < 1 ? interpolateCamera(start, target, progress) : target);
        flightFrame.current = progress < 1 ? requestAnimationFrame(tick) : 0;
      };
      flightFrame.current = requestAnimationFrame(tick);
    });
    resize.observe(stage);
    return () => {
      resize.disconnect();
      stopFlight();
    };
  }, [albumBounds, minimumZoom, selection, status, stopCameraMotion, stopFlight]);

  useLayoutEffect(() => {
    const api = mapsApi.current;
    const instance = map.current;
    const card = journal.current;
    const stage = canvas.current;
    if (!browsing || !activePoint || !api || !instance || !card || !stage || status !== 'ready') return;
    const destination = new api.LatLng(activePoint);
    const projection = new api.OverlayView();
    let positioned = false;
    projection.onAdd = () => {};
    projection.onRemove = () => {};
    projection.draw = () => {
      if (positioned || flightFrame.current) return;
      const transform = projection.getProjection();
      if (!transform) return;
      const point = transform.fromLatLngToContainerPixel(destination);
      if (!point) return;
      positioned = true;
      const area = stage.getBoundingClientRect();
      const viewer = card.getBoundingClientRect();
      const margin = 36;
      const left = viewer.left - area.left;
      const right = viewer.right - area.left;
      const top = viewer.top - area.top;
      const bottom = viewer.bottom - area.top;
      const visible = point.x >= margin && point.x <= area.width - margin
        && point.y >= margin && point.y <= area.height - 44 - margin;
      const hiddenByViewer = point.x >= left - margin && point.x <= right + margin
        && point.y >= top - margin && point.y <= bottom + margin;
      if (visible && !hiddenByViewer) return;
      const padding = journalPadding(area, viewer);
      const spaceWidth = area.width - padding.left - padding.right;
      const spaceHeight = area.height - padding.top - padding.bottom;
      const previous = browsing.previousPoint;
      const lastPoint = previous && transform.fromLatLngToContainerPixel(new api.LatLng(previous));
      if (previous && lastPoint && spaceWidth > 0 && spaceHeight > 0
        && (Math.abs(point.x - lastPoint.x) > spaceWidth || Math.abs(point.y - lastPoint.y) > spaceHeight)) {
        instance.moveCamera(cameraForBounds(albumBounds ?? boundsForPoints([previous, activePoint]), area, padding, minimumZoom, maximumZoom));
        return;
      }
      const target = {
        x: padding.left + Math.max(0, spaceWidth) / 2,
        y: padding.top + Math.max(0, spaceHeight) / 2,
      };
      const dx = point.x - target.x;
      const dy = point.y - target.y;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(dx) >= area.width || Math.abs(dy) >= area.height) {
        const center = transform.fromContainerPixelToLatLng(new api.Point(area.width / 2 + dx, area.height / 2 + dy));
        if (center) instance.setCenter(center.toJSON());
      } else {
        instance.panBy(dx, dy);
      }
    };
    projection.setMap(instance);
    return () => projection.setMap(null);
  }, [browsing, activePoint, albumBounds, minimumZoom, status]);

  useEffect(() => {
    const stage = canvas.current;
    const instance = map.current;
    if (!stage || !instance || status !== 'ready') return;
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let camera: Camera;
    let offset: Pixel;
    let targetZoom = 0;
    let velocity = 0;
    let lastFrameTime = 0;
    const renderWheelZoom = (now: number) => {
      const displacement = camera.zoom - targetZoom;
      const elapsed = Math.max(0, now - lastFrameTime) / 48;
      const decay = Math.exp(-elapsed);
      // Carry velocity between wheel events so new input doesn't restart the easing.
      const momentum = velocity + displacement;
      const remaining = (displacement + momentum * elapsed) * decay;
      velocity = (velocity - momentum * elapsed) * decay;
      const settled = Math.abs(remaining) < 0.002 || displacement * remaining <= 0;
      const zoom = settled ? targetZoom : targetZoom + remaining;
      camera = zoomAtPoint(camera, zoom, offset);
      lastFrameTime = now;
      instance.moveCamera(camera);
      wheelFrame.current = zoom === targetZoom ? 0 : requestAnimationFrame(renderWheelZoom);
    };
    const onWheel = (event: WheelEvent) => {
      if (!event.deltaY || (!expanded && coarsePointer.matches)) return;
      if (event.ctrlKey || event.metaKey) {
        stopCameraMotion();
        return;
      }
      stopFlight();
      if (!wheelFrame.current) {
        const center = instance.getCenter()?.toJSON();
        const zoom = instance.getZoom();
        if (!center || zoom === undefined) return;
        camera = { center, zoom };
        targetZoom = zoom;
        velocity = 0;
      }
      event.preventDefault();
      event.stopPropagation();
      const area = stage.getBoundingClientRect();
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? area.height : 1;
      // Compress large deltas smoothly, including devices that scroll a page at a time.
      const zoomDelta = -0.42 * Math.tanh(event.deltaY * unit / 105);
      targetZoom = Math.max(minimumZoom, Math.min(maximumZoom, targetZoom + zoomDelta));
      if (velocity * (targetZoom - camera.zoom) < 0) velocity = 0;
      offset = {
        x: event.clientX - area.left - area.width / 2,
        y: event.clientY - area.top - area.height / 2,
      };
      if (reducedMotion.matches) {
        stopWheelZoom();
        instance.moveCamera(zoomAtPoint(camera, targetZoom, offset));
      } else if (!wheelFrame.current && targetZoom !== camera.zoom) {
        lastFrameTime = performance.now();
        wheelFrame.current = requestAnimationFrame(renderWheelZoom);
      }
    };
    stage.addEventListener('wheel', onWheel, { capture: true, passive: false });
    stage.addEventListener('pointerdown', stopCameraMotion, true);
    stage.addEventListener('keydown', stopCameraMotion, true);
    return () => {
      stage.removeEventListener('wheel', onWheel, true);
      stage.removeEventListener('pointerdown', stopCameraMotion, true);
      stage.removeEventListener('keydown', stopCameraMotion, true);
      stopWheelZoom();
    };
  }, [expanded, minimumZoom, status, stopCameraMotion, stopFlight, stopWheelZoom]);

  useEffect(() => {
    if (!apiKey || !canvas.current) return;
    let disposed = false;
    const allClusters = prepareClustering(points);
    let clustersAtZoom = allClusters;
    let focusedPoint: MapPoint | null = null;
    type Cluster = ReturnType<typeof allClusters>[number];
    const markers = new Map<string, { source: Cluster | MapPoint; canSplit: boolean; remove(): void }>();
    let zoomListener: Listener | undefined;
    const removeMarker = (id: string) => {
      markers.get(id)?.remove();
      markers.delete(id);
      markersById.current.delete(id);
    };
    const host = window as MapsWindow;
    const previousAuthFailure = host.gm_authFailure;
    host.gm_authFailure = () => { if (!disposed) setStatus('error'); };
    loadMaps(apiKey).then(async (maps) => {
      const { AdvancedMarkerElement } = await maps.importLibrary('marker');
      if (disposed || !canvas.current) return;
      const instance = new maps.Map(canvas.current, {
        center: isPreview ? { lat: 34, lng: -158 } : sampleViews[2].center,
        zoom: isPreview ? 2 : 12, mapId: 'DEMO_MAP_ID',
        mapTypeId: 'roadmap', colorScheme: 'LIGHT',
        gestureHandling: window.matchMedia('(pointer: coarse)').matches ? 'cooperative' : 'greedy',
        draggableCursor: 'default', draggingCursor: 'default',
        mapTypeControl: false, fullscreenControl: false, streetViewControl: false,
        cameraControl: false, zoomControl: true, keyboardShortcuts: true,
        clickableIcons: false, isFractionalZoomEnabled: true, minZoom: minimumZoom, maxZoom: maximumZoom,
      });
      map.current = instance;
      mapsApi.current = maps;
      let renderedClusters: Cluster[] = [];
      let renderedFocus: MapPoint | null = null;
      let renderedAtMaxZoom = false;
      const renderMarkers = () => {
        const zoom = instance.getZoom() ?? 2;
        const atMaxZoom = zoom >= maximumZoom;
        const clusters = clustersAtZoom(zoom);
        if (focusedPoint === renderedFocus && atMaxZoom === renderedAtMaxZoom
          && clusters.length === renderedClusters.length
          && clusters.every((cluster, index) => cluster === renderedClusters[index])) return;
        renderedClusters = [...clusters];
        renderedFocus = focusedPoint;
        renderedAtMaxZoom = atMaxZoom;
        if (focusedPoint) clusters.push({
          id: focusedPoint.id,
          members: [focusedPoint],
          position: focusedPoint,
          thumbnail: focusedPoint.thumbnail,
          splitZoom: Infinity,
        });
        const visible = new Set(clusters.map(({ id }) => id));
        for (const id of markers.keys()) {
          if (!visible.has(id)) removeMarker(id);
        }
        for (const cluster of clusters) {
          const { id, members, position, thumbnail, splitZoom } = cluster;
          const grouped = members.length > 1;
          const isActive = id === focusedPoint?.id;
          const canSplit = grouped && splitZoom <= maximumZoom && !atMaxZoom;
          const source = isActive && focusedPoint ? focusedPoint : cluster;
          const markerRecord = markers.get(id);
          if (markerRecord?.source === source && markerRecord.canSplit === canSplit) continue;
          removeMarker(id);
          const represented = members.find((member) => thumbnail && member.thumbnail === thumbnail);
          const first = represented ?? members.find(({ place }) => thumbnail && coverThumbnail(place) === thumbnail) ?? members[0];
          const photo = represented?.photo ?? first.place.cover ?? first.photo;
          const count = String(members.length);
          const pin = document.createElement('span');
          if (thumbnail) {
            pin.className = 'places-pin places-pin-photo';
            const image = document.createElement('img');
            image.src = thumbnail;
            image.alt = '';
            image.width = 96;
            image.height = 96;
            image.decoding = 'async';
            pin.append(image);
            if (grouped) {
              const badge = document.createElement('span');
              badge.className = 'places-pin-count';
              badge.textContent = count;
              badge.setAttribute('aria-hidden', 'true');
              pin.append(badge);
            }
          } else {
            pin.className = grouped ? 'places-cluster' : 'places-pin';
            if (grouped) pin.textContent = count;
          }
          if (isActive) pin.classList.add('is-current-photo');
          const kind = members.every(({ photo }) => photo) ? 'photos' : 'locations';
          const title = photo
            ? `${first.place.name} · ${photo.alt}${isActive && first.approximate ? ' (approximate location)' : ''}`
            : grouped ? `${canSplit ? 'Zoom in on' : 'Browse'} ${count} nearby ${kind}` : first.place.name;
          const marker = new AdvancedMarkerElement({
            map: instance, position, title, gmpClickable: true, anchorLeft: '-50%', anchorTop: '-50%',
            zIndex: isActive ? 1000 : 0,
          });
          if (isActive) marker.setAttribute('aria-current', 'true');
          marker.append(pin);
          markersById.current.set(id, marker);
          const onClick = () => {
            if (canSplit && !photo) {
              setSelection(null);
              instance.setCenter(position);
              instance.setZoom(splitZoom);
              return;
            }
            returnMarker.current = id;
            const spansAlbums = members.some(({ place }) => place !== first.place
              && (!first.place.album || place.album !== first.place.album));
            const nearby = spansAlbums ? { members, zoom: canSplit ? splitZoom : undefined } : undefined;
            setSelection({ place: first.place, photo, anchor: position, nearby });
          };
          marker.addEventListener('gmp-click', onClick);
          markers.set(id, {
            source,
            canSplit,
            remove() {
              marker.removeEventListener('gmp-click', onClick);
              marker.map = null;
            },
          });
        }
      };
      highlightPoint.current = (point) => {
        if (point === focusedPoint) return;
        focusedPoint = point;
        clustersAtZoom = point
          ? prepareClustering(points.filter((item) => item.lat !== point.lat || item.lng !== point.lng))
          : allClusters;
        renderMarkers();
      };
      zoomListener = instance.addListener('zoom_changed', renderMarkers);
      if (isPreview) instance.fitBounds(travelViews[0].bounds, 26);
      renderMarkers();
      setStatus('ready');
    }).catch(() => { if (!disposed) setStatus('error'); });
    return () => {
      disposed = true;
      for (const id of markers.keys()) removeMarker(id);
      zoomListener?.remove();
      host.gm_authFailure = previousAuthFailure;
      map.current = null;
      mapsApi.current = null;
      highlightPoint.current = null;
    };
  }, [apiKey, isPreview, minimumZoom, points, travelViews]);

  useEffect(() => {
    map.current?.setOptions({ gestureHandling: expanded || !window.matchMedia('(pointer: coarse)').matches ? 'greedy' : 'cooperative' });
  }, [expanded, status]);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) setExpanded(false);
      if (event.key !== 'Tab') return;
      const elements = Array.from(shell.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]') ?? []).filter((element) => element.getClientRects().length);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    expandButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      expandButton.current?.focus();
    };
  }, [expanded]);

  const closeSelection = () => {
    setSelection(null);
    const id = returnMarker.current;
    requestAnimationFrame(() => (markersById.current.get(id ?? '') ?? expandButton.current)?.focus({ preventScroll: true }));
  };

  return (
    <div ref={shell} className={`places-map-shell ${expanded ? 'is-expanded' : ''}`} role={expanded ? 'dialog' : 'region'} aria-modal={expanded || undefined} aria-label="Explore the places map" onKeyDown={(event) => {
      if (event.key !== 'Escape' || !selection) return;
      event.preventDefault();
      closeSelection();
    }}>
      <div className="places-toolbar">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Map views">
          {isPreview ? travelViews.map((view) => (
            <button key={view.name} disabled={status !== 'ready'} className="places-control" onClick={() => {
              stopCameraMotion();
              map.current?.fitBounds(view.bounds, 26);
              setSelection(null);
            }}>{view.name}</button>
          )) : sampleViews.map((view) => (
            <button key={view.name} disabled={status !== 'ready'} className="places-control" onClick={() => {
              stopCameraMotion();
              map.current?.setCenter(view.center);
              map.current?.setZoom(view.zoom);
              setSelection(null);
            }}>{view.name}</button>
          ))}
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <button ref={expandButton} className="places-control" aria-label={expanded ? 'Exit full screen' : 'Enter full screen'} onClick={() => setExpanded(!expanded)}>{expanded ? 'Exit full screen' : 'Full screen'}</button>
        </div>
      </div>
      <div className="places-map-content">
        <div className="places-map-stage">
          <div ref={canvas} className="places-google-canvas" aria-label={isPreview ? 'Interactive travel map' : 'Interactive map of sample Tokyo locations'} />
          {status !== 'ready' && <div className="places-map-message" role="status">
            <p className="text-xl font-medium">{status === 'loading' ? 'Opening the map…' : 'The map is unavailable.'}</p>
            <p className="mt-2 max-w-sm text-sm leading-6">{status === 'loading' ? 'Connecting to Google Maps.' : 'The map connection is unavailable. Try again later.'}</p>
            {status === 'error' && <button className="places-control mt-4" onClick={() => window.location.reload()}>Reload page</button>}
          </div>}
          <div className="sr-only" role="status">{selectedPlace && !hasJournal ? selectedPlace.name : ''}</div>
          {selectedPlace && !hasJournal && status === 'ready' && <aside className="places-sample-note" aria-label="Selected place">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-medium">{selectedPlace.name}</h2>
              <button className="places-control shrink-0" onClick={closeSelection} aria-label="Close location details">Close</button>
            </div>
            {!isPreview && <p className="mt-1 text-sm leading-6">Sample location.</p>}
          </aside>}
          {hasJournal && <aside ref={journal} className="places-journal" aria-labelledby="places-journal-title">
            <div className="places-journal-heading">
              <h2 id="places-journal-title" ref={detailsHeading} tabIndex={-1} className="min-w-0 text-base font-semibold tracking-tight">{selectedPlace?.album ?? selectedPlace?.name ?? 'Photos here'}</h2>
              <button className="places-control shrink-0" onClick={closeSelection} aria-label="Close location details">Close</button>
            </div>
            <PlaceAlbum images={images} activePhoto={activePhoto}
              onPhotoChange={(photo) => {
                if (selection && photo.src !== activePhoto?.src) {
                  stopWheelZoom();
                  setFrame({ selection, photo, previousPoint: activePoint });
                }
              }}
              showPlace={albumPlaces.length > 1 || !!selectedCluster} approximate={!!activePoint?.approximate}
              nearbyAction={selection && 'nearby' in selection && selection.nearby && (
                <button className="places-control shrink-0" onClick={() => {
                  const { nearby, anchor } = selection;
                  if (!nearby) return;
                  if (nearby.zoom !== undefined) {
                    stopCameraMotion();
                    map.current?.setCenter(anchor);
                    map.current?.setZoom(nearby.zoom);
                    closeSelection();
                  } else {
                    setSelection({ cluster: nearby.members, anchor });
                  }
                }}>{selection.nearby.zoom === undefined ? 'Nearby photos' : 'Nearby pins'}</button>
              )} />
          </aside>}
        </div>
      </div>
      <div className="places-map-caption"><p>{isPreview ? `Local preview · ${new Set(points.map(({ place }) => place)).size} places` : 'Tokyo preview · 4 sample locations'}</p><p className="hidden sm:block">Scroll to zoom · Drag to explore</p></div>
    </div>
  );
}
