// import MapView, { Marker, Polyline } from "react-native-maps";
// import { DimensionValue, StyleSheet, View } from "react-native";
// import { colors } from "@/constants/theme";

// const route = [
//   { latitude: 40.741, longitude: -73.989 },
//   { latitude: 40.744, longitude: -73.982 },
//   { latitude: 40.749, longitude: -73.978 },
//   { latitude: 40.754, longitude: -73.984 }
// ];

// type Props = {
//   muted?: boolean;
//   height?: DimensionValue;
// };

// export function MapBackdrop({ muted = false, height = "100%" }: Props) {
//   return (
//     <View style={[styles.wrap, { height }]}>
//       <MapView
//         style={StyleSheet.absoluteFill}
//         initialRegion={{
//           latitude: 40.747,
//           longitude: -73.984,
//           latitudeDelta: 0.035,
//           longitudeDelta: 0.035
//         }}
//         customMapStyle={muted ? darkMapStyle : undefined}
//         showsUserLocation={false}
//         pitchEnabled={false}
//         toolbarEnabled={false}
//       >
//         <Polyline coordinates={route} strokeColor={colors.route} strokeWidth={6} />
//         <Marker coordinate={route[0]} title="Pickup" pinColor={colors.accent} />
//         <Marker coordinate={route[route.length - 1]} title="Dropoff" pinColor={colors.accentBlue} />
//       </MapView>
//       <View style={muted ? styles.darkScrim : styles.scrim} pointerEvents="none" />
//     </View>
//   );
// }

// const darkMapStyle = [
//   { elementType: "geometry", stylers: [{ color: "#111827" }] },
//   { elementType: "labels.text.fill", stylers: [{ color: "#8EA0B8" }] },
//   { elementType: "labels.text.stroke", stylers: [{ color: "#0B1018" }] },
//   { featureType: "road", elementType: "geometry", stylers: [{ color: "#222B3A" }] },
//   { featureType: "water", elementType: "geometry", stylers: [{ color: "#070B12" }] }
// ];

// const styles = StyleSheet.create({
//   wrap: {
//     width: "100%",
//     overflow: "hidden",
//     backgroundColor: colors.background
//   },
//   scrim: {
//     position: "absolute",
//     top: 0,
//     right: 0,
//     bottom: 0,
//     left: 0,
//     backgroundColor: "rgba(6,8,13,0.18)"
//   },
//   darkScrim: {
//     position: "absolute",
//     top: 0,
//     right: 0,
//     bottom: 0,
//     left: 0,
//     backgroundColor: "rgba(6,8,13,0.38)"
//   }
// });
