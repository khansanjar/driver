import React, { useMemo, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import MapWebview from "./MapWebview";
import { colors } from "@/constants/theme";
import { MapCoordinate, MapRegion } from "@/types/type";
import * as Location from "expo-location";
import { ActivityIndicator } from "react-native";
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
  destination?: MapCoordinate;
  onRouteStatusChange?: (isValid: boolean) => void;
};

const DriverMap = ({ destination, onRouteStatusChange }: Props) => {
  const [driverLocation, setDriverLocation] = useState<MapCoordinate | null>(null);

  useEffect(() => {
    let watchSubscription: Location.LocationSubscription | null = null;

    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      const initialLocation = await Location.getCurrentPositionAsync({});
      setDriverLocation({
        latitude: initialLocation.coords.latitude,
        longitude: initialLocation.coords.longitude,
      });

      watchSubscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (location) => {
          setDriverLocation({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          });
        }
      );
    })();

    return () => {
      watchSubscription?.remove();
    };
  }, []);

  const region = useMemo(() => {
    if (!driverLocation) return { latitude: 0, longitude: 0, latitudeDelta: 0.035, longitudeDelta: 0.035 };
    return calculateRegion(driverLocation, destination);
  }, [driverLocation, destination]);

  const handleRouteStatusChange = (isValid: boolean) => {
    onRouteStatusChange?.(isValid);
  };
if (!driverLocation) {
  return (
    <View style={[styles.container, styles.loadingContainer]}>
      <ActivityIndicator size="large" color={colors.accentBlue} />
    </View>
  );
}

  return (
    <View style={styles.container}>
      <MapWebview
        region={region}
        markers={[{ id: "driver", title: "Your location", ...driverLocation }]}
        directions={
          destination
            ? {
                origin: driverLocation,
                destination: destination,
                strokeColor: colors.accentBlue,
                strokeWidth: 5,
              }
            : undefined
        }
        userLocation={driverLocation}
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
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});
