import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MapBackdrop } from "@/components/MapBackdrop";
import { colors, radii, shadow, spacing, typography } from "@/constants/theme";

export default function RideSummaryScreen() {
  return (
    <View style={styles.screen}>
      <MapBackdrop muted />
      <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.label}>Trip complete</Text>
          <Text style={styles.fare}>$32.40</Text>
          <Text style={styles.subcopy}>Final fare earned</Text>

          <View style={styles.timeline}>
            <View style={styles.timePoint}>
              <View style={styles.dot} />
              <Text style={styles.time}>10:18 PM</Text>
              <Text style={styles.caption}>Pickup</Text>
            </View>
            <View style={styles.timelineLine} />
            <View style={styles.timePoint}>
              <View style={[styles.dot, styles.blueDot]} />
              <Text style={styles.time}>10:42 PM</Text>
              <Text style={styles.caption}>Dropoff</Text>
            </View>
          </View>

          <Text style={styles.rateLabel}>Rate passenger</Text>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons key={star} name="star" size={34} color={colors.warning} />
            ))}
          </View>
          <Pressable style={styles.doneButton}>
            <Text style={styles.doneText}>Done</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, padding: spacing.lg, justifyContent: "center" },
  card: {
    ...shadow,
    borderRadius: radii.lg,
    backgroundColor: "rgba(17,22,32,0.92)",
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.xl,
    alignItems: "center"
  },
  label: { color: colors.accent, fontWeight: "900", fontSize: typography.label, textTransform: "uppercase" },
  fare: { color: colors.text, fontSize: 60, fontWeight: "900", marginTop: spacing.sm },
  subcopy: { color: colors.textMuted, fontSize: typography.body },
  timeline: { width: "100%", flexDirection: "row", alignItems: "center", marginVertical: spacing.xl },
  timePoint: { width: 92, alignItems: "center", gap: 4 },
  dot: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.accent },
  blueDot: { backgroundColor: colors.accentBlue },
  timelineLine: { flex: 1, height: 3, backgroundColor: colors.surfaceSoft },
  time: { color: colors.text, fontWeight: "900" },
  caption: { color: colors.textMuted, fontSize: 12 },
  rateLabel: { color: colors.text, fontSize: typography.heading, fontWeight: "900" },
  stars: { flexDirection: "row", gap: spacing.sm, marginVertical: spacing.md },
  doneButton: { width: "100%", height: 56, borderRadius: radii.md, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" },
  doneText: { color: colors.background, fontWeight: "900", fontSize: 17 }
});
