export type MapCoordinate = {
  latitude: number;
  longitude: number;
};

export type MapRegion = MapCoordinate & {
  latitudeDelta: number;
  longitudeDelta: number;
};

export type MapMarker = MapCoordinate & {
  id: string;
  title?: string;
};

export type MapDirections = {
  origin: MapCoordinate;
  destination: MapCoordinate;
  routeGeometry?: [number, number][];
  strokeColor?: string;
  strokeWidth?: number;
};

export type MapWebviewProps = {
  region: MapRegion;
  markers?: MapMarker[];
  directions?: MapDirections;
  userLocation?: MapCoordinate;
  onRouteStatusChange?: (isValid: boolean) => void;
};
