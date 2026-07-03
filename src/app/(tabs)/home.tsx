import React from "react";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown, SlideInUp } from "react-native-reanimated";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DriverMap from "@/components/drivermap";
import { MetricPill } from "@/components/MetricPill";
import { colors, radii, shadow, spacing, typography } from "@/constants/theme";
import { MapCoordinate } from "@/types/type";

export default function HomeScreen() {
  const [incomingRideDestination, setIncomingRideDestination] = React.useState<MapCoordinate | undefined>(undefined);

  // React.useEffect(() => {
  //   setIncomingRideDestination({
  //     latitude: 40.754,
  //     longitude: -73.978,
  //   });
  // }, []);

  return (
    <View style={styles.screen}>
      <DriverMap destination={incomingRideDestination} />
      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        <Animated.View entering={FadeInDown.springify()} style={styles.onlineCard}>
          <View>
            <Text style={styles.kicker}>Driver mode</Text>
            <Text style={styles.onlineText}>GO ONLINE</Text>
          </View>
          <View style={styles.toggle}>
            <View style={styles.toggleKnob} />
          </View>
        </Animated.View>

        <Animated.View entering={SlideInUp.springify().damping(16)} style={styles.rideSheet}>
          <View style={styles.sheetHeader}>
            <View style={styles.timer}>
              <Text style={styles.timerText}>18</Text>
            </View>
            <View style={styles.requestCopy}>
              <Text style={styles.requestLabel}>Incoming ride</Text>
              <Text style={styles.price}>$14.50</Text>
            </View>
          </View>
          <View style={styles.metricsRow}>
            <MetricPill icon="navigate" value="2.4 mi" label="Pickup" />
            <MetricPill icon="star" value="4.96" label="Rider" />
          </View>
          <Pressable style={styles.acceptButton}>
            <Ionicons name="checkmark-circle" size={22} color={colors.background} />
            <Text style={styles.acceptText}>Accept Ride</Text>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, padding: spacing.md, justifyContent: "space-between" },
  onlineCard: {
    ...shadow,
    alignSelf: "center",
    minWidth: 238,
    borderRadius: radii.pill,
    backgroundColor: colors.overlay,
    borderWidth: 1,
    borderColor: "rgba(40,242,156,0.32)",
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.lg
  },
  kicker: { color: colors.textMuted, fontSize: 11, fontWeight: "700", textTransform: "uppercase" },
  onlineText: { color: colors.text, fontSize: typography.body, fontWeight: "900", marginTop: 2 },
  toggle: {
    width: 58,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.accent,
    padding: 4,
    alignItems: "flex-end",
    shadowColor: colors.accent,
    shadowOpacity: 0.7,
    shadowRadius: 14
  },
  toggleKnob: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.background },
  rideSheet: {
    ...shadow,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.md
  },
  sheetHeader: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  timer: {
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 6,
    borderColor: colors.accent,
    alignItems: "center",
    justifyContent: "center"
  },
  timerText: { color: colors.text, fontSize: 24, fontWeight: "900" },
  requestCopy: { flex: 1 },
  requestLabel: { color: colors.textMuted, fontSize: typography.label, fontWeight: "700" },
  price: { color: colors.text, fontSize: 42, fontWeight: "900", letterSpacing: 0 },
  metricsRow: { flexDirection: "row", gap: spacing.sm },
  acceptButton: {
    height: 58,
    borderRadius: radii.md,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  acceptText: { color: colors.background, fontSize: 18, fontWeight: "900" }
});