import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { recentTrips, weeklyEarnings } from "@/constants/mockData";
import { colors, radii, shadow, spacing, typography } from "@/constants/theme";

const maxAmount = Math.max(...weeklyEarnings.map((item) => item.amount));

export default function EarningsScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Earnings</Text>
          <Text style={styles.title}>This week</Text>
          <Text style={styles.total}>$1,522</Text>
        </View>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.cardTitle}>Weekly trend</Text>
            <Text style={styles.delta}>+18%</Text>
          </View>
          <View style={styles.chart}>
            {weeklyEarnings.map((item) => (
              <View key={item.day + item.amount} style={styles.barColumn}>
                <View style={[styles.bar, { height: 44 + (item.amount / maxAmount) * 118 }]} />
                <Text style={styles.day}>{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.cashOutCard}>
          <View>
            <Text style={styles.label}>Available now</Text>
            <Text style={styles.cashAmount}>$486.20</Text>
          </View>
          <Pressable style={styles.cashButton}>
            <Ionicons name="flash" size={18} color={colors.background} />
            <Text style={styles.cashText}>Cash Out</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Recent trips</Text>
        <FlatList
          data={recentTrips}
          scrollEnabled={false}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <View style={styles.tripRow}>
              <View style={styles.tripIcon}>
                <Ionicons name="car-sport" size={20} color={colors.accent} />
              </View>
              <View style={styles.tripCopy}>
                <Text style={styles.tripPlace}>{item.place}</Text>
                <Text style={styles.tripTime}>{item.time}</Text>
              </View>
              <Text style={styles.tripAmount}>{item.amount}</Text>
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 112, gap: spacing.lg },
  header: { gap: 2 },
  eyebrow: { color: colors.accent, fontSize: typography.label, fontWeight: "900", textTransform: "uppercase" },
  title: { color: colors.text, fontSize: typography.heading, fontWeight: "900" },
  total: { color: colors.text, fontSize: 54, fontWeight: "900", marginTop: spacing.sm },
  chartCard: {
    ...shadow,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.lg
  },
  chartHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { color: colors.text, fontSize: typography.body, fontWeight: "900" },
  delta: { color: colors.accent, fontSize: typography.body, fontWeight: "900" },
  chart: { height: 190, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: spacing.lg },
  barColumn: { alignItems: "center", gap: spacing.sm },
  bar: { width: 28, borderRadius: 14, backgroundColor: colors.accentBlue },
  day: { color: colors.textMuted, fontWeight: "800" },
  cashOutCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.lightCard,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  label: { color: colors.textFaint, fontSize: typography.label, fontWeight: "800" },
  cashAmount: { color: colors.background, fontSize: 32, fontWeight: "900", marginTop: 4 },
  cashButton: {
    height: 48,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.accent,
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  cashText: { color: colors.background, fontWeight: "900" },
  sectionTitle: { color: colors.text, fontSize: typography.heading, fontWeight: "900" },
  separator: { height: spacing.sm },
  tripRow: {
    minHeight: 72,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  tripIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.surfaceSoft, alignItems: "center", justifyContent: "center" },
  tripCopy: { flex: 1 },
  tripPlace: { color: colors.text, fontWeight: "800", fontSize: typography.body },
  tripTime: { color: colors.textMuted, marginTop: 3 },
  tripAmount: { color: colors.text, fontWeight: "900", fontSize: typography.body }
});
