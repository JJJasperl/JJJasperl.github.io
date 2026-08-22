export type TravelPlace = {
  id: string;
  city: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  year: number;
  caption: string;
  image?: string;
};

// Add only places Jasper has explicitly approved for public display.
// countryCode must use the ISO alpha-3 code expected by the map data.
export const travelPlaces: TravelPlace[] = [];
