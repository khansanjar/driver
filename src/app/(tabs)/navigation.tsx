import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import DriverMap from "@/components/drivermap";
import { colors, radii, shadow, spacing, typography } from "@/constants/theme";

export default function NavigationScreen() {
  return (
    <View style={styles.screen}>
      <DriverMap />
      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        <Animated.View entering={FadeInDown.springify()} style={styles.turnBanner}>
          <View style={styles.turnIcon}>
            <Ionicons name="arrow-back" size={34} color={colors.background} />
          </View>
          <View style={styles.turnCopy}>
            <Text style={styles.turnDistance}>500 ft</Text>
            <Text style={styles.turnText}>Turn left on 5th Ave</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.springify()} style={styles.bottomCard}>
          <View style={styles.tripStats}>
            <View>
              <Text style={styles.bigStat}>8 min</Text>
              <Text style={styles.statLabel}>ETA</Text>
            </View>
            <View style={styles.divider} />
            <View>
              <Text style={styles.bigStat}>2.8 mi</Text>
              <Text style={styles.statLabel}>Remaining</Text>
            </View>
          </View>
          <Pressable style={styles.sosButton}>
            <Ionicons name="warning" size={20} color={colors.text} />
            <Text style={styles.sosText}>SOS</Text>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, padding: spacing.md, justifyContent: "space-between" },
  turnBanner: {
    ...shadow,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  turnIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center"
  },
  turnCopy: { flex: 1 },
  turnDistance: { color: colors.accent, fontSize: typography.label, fontWeight: "900" },
  turnText: { color: colors.text, fontSize: 22, fontWeight: "900", marginTop: 2 },
  bottomCard: {
    ...shadow,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  tripStats: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-around" },
  bigStat: { color: colors.text, fontSize: 24, fontWeight: "900" },
  statLabel: { color: colors.textMuted, fontSize: 12, fontWeight: "700", marginTop: 4 },
  divider: { width: 1, height: 42, backgroundColor: colors.border },
  sosButton: {
    width: 72,
    height: 54,
    borderRadius: radii.md,
    backgroundColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 4
  },
  sosText: { color: colors.text, fontWeight: "900" }
});
