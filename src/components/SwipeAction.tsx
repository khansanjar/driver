import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing } from "@/constants/theme";

type Props = {
  label: string;
};

export function SwipeAction({ label }: Props) {
  return (
    <View style={styles.track}>
      <View style={styles.thumb}>
        <Ionicons name="chevron-forward" size={24} color={colors.background} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Ionicons name="chevron-forward" size={22} color={colors.textFaint} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 62,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceSoft,
    borderColor: colors.border,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  thumb: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center"
  },
  label: {
    flex: 1,
    textAlign: "center",
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
  }
});
