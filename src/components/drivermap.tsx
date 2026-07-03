import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";

import MapWebview from "./MapWebview";
import { colors } from "@/constants/theme";
import { MapCoordinate, MapRegion } from "@/types/type";

const demoDriverLocation: MapCoordinate = {
  latitude: 40.747,
  longitude: -73.984,
};

const demoDestination: MapCoordinate = {
  latitude: 40.754,
  longitude: -73.978,
};

function calculateRegion(origin: MapCoordinate, destination?: MapCoordinate): MapRegion {
  if (!destination) {
    return {
      ...origin,
      latitudeDelta: 0.035,
      longitudeDelta: 0.035,
    };
  }

  const minLat = Math.min(origin.latitude, destination.latitude);
  const maxLat = Math.max(origin.latitude, destination.latitude);
  const minLng = Math.min(origin.longitude, destination.longitude);
  const maxLng = Math.max(origin.longitude, destination.longitude);

  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: Math.max((maxLat - minLat) * 2.5, 0.02),
    longitudeDelta: Math.max((maxLng - minLng) * 2.5, 0.02),
  };
}

type Props = {
  showDestination?: boolean;
  onRouteStatusChange?: (isValid: boolean) => void;
};

const DriverMap = ({ showDestination = true, onRouteStatusChange }: Props) => {
  const region = useMemo(
    () => calculateRegion(demoDriverLocation, showDestination ? demoDestination : undefined),
    [showDestination],
  );

  const handleRouteStatusChange = (isValid: boolean) => {
    onRouteStatusChange?.(isValid);
  };

  return (
    <View style={styles.container}>
      <MapWebview
        region={region}
        markers={[{ id: "pickup", title: "Pickup", ...demoDriverLocation }]}
        directions={
          showDestination
            ? {
                origin: demoDriverLocation,
                destination: demoDestination,
                strokeColor: colors.accentBlue,
                strokeWidth: 5,
              }
            : undefined
        }
        userLocation={demoDriverLocation}
        onRouteStatusChange={handleRouteStatusChange}
      />
    </View>
  );
};

export default DriverMap;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
