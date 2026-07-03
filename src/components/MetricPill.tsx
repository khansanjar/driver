import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
};

export function MetricPill({ icon, label, value }: Props) {
  return (
    <View style={styles.pill}>
      <Ionicons name={icon} size={18} color={colors.accent} />
      <View>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flex: 1,
    minHeight: 64,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceSoft,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  value: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2
  }
});
