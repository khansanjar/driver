import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radii, shadow, spacing, typography } from "@/constants/theme";

const performance = [
  { label: "Acceptance", value: "94%", icon: "checkmark-done" },
  { label: "Cancel rate", value: "1.8%", icon: "close-circle" },
  { label: "On-time", value: "97%", icon: "time" },
  { label: "Docs", value: "Verified", icon: "document-text" }
] as const;

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.initials}>AR</Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color={colors.warning} />
              <Text style={styles.ratingText}>4.98</Text>
            </View>
          </View>
          <Text style={styles.name}>Alex Rivera</Text>
          <Text style={styles.subcopy}>Gold driver · 2,418 trips</Text>
        </View>

        <View style={styles.grid}>
          {performance.map((item) => (
            <View key={item.label} style={styles.metricCard}>
              <Ionicons name={item.icon} size={22} color={colors.accent} />
              <Text style={styles.metricValue}>{item.value}</Text>
              <Text style={styles.metricLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.settingsCard}>
          {["Vehicle: 2024 Kia EV6", "Insurance valid until Dec 2026", "Background check verified", "Payout account connected"].map((item) => (
            <View key={item} style={styles.settingRow}>
              <Ionicons name="shield-checkmark" size={20} color={colors.accent} />
              <Text style={styles.settingText}>{item}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 112, gap: spacing.lg },
  profileCard: {
    ...shadow,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.xl,
    alignItems: "center"
  },
  avatar: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.accent
  },
  initials: { color: colors.text, fontSize: 34, fontWeight: "900" },
  ratingBadge: {
    position: "absolute",
    bottom: -7,
    borderRadius: radii.pill,
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 3
  },
  ratingText: { color: colors.text, fontWeight: "900" },
  name: { color: colors.text, fontSize: typography.heading, fontWeight: "900", marginTop: spacing.lg },
  subcopy: { color: colors.textMuted, marginTop: 4 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  metricCard: {
    width: "48.5%",
    minHeight: 120,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    justifyContent: "space-between"
  },
  metricValue: { color: colors.text, fontSize: 24, fontWeight: "900" },
  metricLabel: { color: colors.textMuted, fontWeight: "700" },
  settingsCard: { borderRadius: radii.lg, backgroundColor: colors.surface, overflow: "hidden" },
  settingRow: {
    minHeight: 62,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  settingText: { flex: 1, color: colors.text, fontSize: typography.body, fontWeight: "700" }
});
