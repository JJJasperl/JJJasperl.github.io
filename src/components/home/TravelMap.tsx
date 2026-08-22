import { motion, useMotionValue, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { travelPlaces } from '../../data/travel';

const lightPalette = {
  ocean: '#aebfc0',
};

const darkPalette = {
  ocean: '#263238',
};

type TravelMapProps = {
  lightMapSource: string;
  darkMapSource: string;
};

function clampZoom(value: number) {
  return Math.min(2.2, Math.max(0.9, value));
}

export default function TravelMap({ lightMapSource, darkMapSource }: TravelMapProps) {
  const [isDark, setIsDark] = useState(false);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsDark(root.classList.contains('dark'));
    const observer = new MutationObserver(updateTheme);
    updateTheme();
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const ocean = isDark ? darkPalette.ocean : lightPalette.ocean;
  const selectedPlace = travelPlaces.find((place) => place.id === selectedPlaceId);
  const mapSource = isDark ? darkMapSource : lightMapSource;

  const zoomBy = (amount: number) => {
    scale.set(clampZoom(scale.get() + amount));
  };

  const resetMap = () => {
    scale.set(1);
    x.set(0);
    y.set(0);
  };

  return (
    <div className="travel-map-shell">
      <div
        className="travel-map-canvas"
        aria-label="Draggable dotted world map for selected travel places"
        aria-describedby="travel-map-help"
        style={{ backgroundColor: ocean }}
        onWheel={(event) => {
          event.preventDefault();
          zoomBy(event.deltaY < 0 ? 0.1 : -0.1);
        }}
      >
        <motion.img
          src={mapSource}
          alt="Dotted world map. No public travel locations have been added yet."
          className="h-full w-full cursor-grab select-none object-contain active:cursor-grabbing"
          draggable={false}
          drag={!reduceMotion}
          dragConstraints={{ left: -220, right: 220, top: -120, bottom: 120 }}
          dragElastic={0.08}
          dragMomentum={false}
          style={{ x, y, scale }}
        />

        <div className="travel-map-controls" aria-label="Map controls">
          <button type="button" onClick={() => zoomBy(0.2)} aria-label="Zoom in">+</button>
          <button type="button" onClick={resetMap}>Reset</button>
          <button type="button" onClick={() => zoomBy(-0.2)} aria-label="Zoom out">-</button>
        </div>
      </div>

      <div className="travel-map-copy" aria-live="polite">
        <div>
          {selectedPlace ? (
            <>
              <p className="travel-map-place">{selectedPlace.city}, {selectedPlace.country}</p>
              <p className="travel-map-caption">{selectedPlace.year}. {selectedPlace.caption}</p>
            </>
          ) : (
            <>
              <p className="travel-map-place">The atlas is ready for selected places.</p>
              <p className="travel-map-caption">No cities or countries are public yet. I will add them after choosing what to share.</p>
            </>
          )}
        </div>

        <div>
          {travelPlaces.length > 0 && (
            <div className="travel-map-place-list" aria-label="Published travel places">
              {travelPlaces.map((place) => (
                <button
                  type="button"
                  onClick={() => setSelectedPlaceId(place.id)}
                  aria-pressed={selectedPlaceId === place.id}
                >
                  {place.city}
                </button>
              ))}
            </div>
          )}
          <p id="travel-map-help" className="travel-map-help">Drag the map to move it. Use the controls or a trackpad to zoom.</p>
        </div>
      </div>
    </div>
  );
}
