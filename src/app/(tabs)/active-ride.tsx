import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DriverMap from "@/components/drivermap";
import { SwipeAction } from "@/components/SwipeAction";
import { colors, radii, shadow, spacing, typography } from "@/constants/theme";

export default function ActiveRideScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.mapPane}>
        <DriverMap />
      </View>
      <SafeAreaView style={styles.card} pointerEvents="box-none">
        <View style={styles.handle} />
        <View style={styles.headerRow}>
          <Image source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240" }} style={styles.avatar} />
          <View style={styles.passengerCopy}>
            <Text style={styles.label}>Passenger</Text>
            <Text style={styles.name}>Maya Chen</Text>
            <Text style={styles.rating}>4.98 rating · 126 trips</Text>
          </View>
          <Text style={styles.price}>$24.80</Text>
        </View>

        <View style={styles.routeBox}>
          <View style={styles.stopRow}>
            <Ionicons name="radio-button-on" size={18} color={colors.accent} />
            <Text style={styles.stopText}>124 W 26th St</Text>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.stopRow}>
            <Ionicons name="location" size={18} color={colors.accentBlue} />
            <Text style={styles.stopText}>88 E Broadway</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.actionButton}>
            <Ionicons name="call" size={22} color={colors.text} />
            <Text style={styles.actionText}>Call</Text>
          </Pressable>
          <Link href="/(tabs)/chat" asChild>
            <Pressable style={styles.actionButton}>
              <Ionicons name="chatbubble-ellipses" size={22} color={colors.text} />
              <Text style={styles.actionText}>Chat</Text>
            </Pressable>
          </Link>
          <Pressable style={styles.actionButton}>
            <Ionicons name="shield-checkmark" size={22} color={colors.text} />
            <Text style={styles.actionText}>Safety</Text>
          </Pressable>
        </View>

        <View style={styles.spacer} />
        <SwipeAction label="Swipe to Start Ride" />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  mapPane: { height: "40%" },
  card: {
    ...shadow,
    flex: 1,
    marginTop: -22,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.lg
  },
  handle: { width: 42, height: 5, borderRadius: 3, backgroundColor: colors.surfaceSoft, alignSelf: "center" },
  headerRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.surfaceSoft },
  passengerCopy: { flex: 1 },
  label: { color: colors.textMuted, fontSize: typography.label, fontWeight: "700" },
  name: { color: colors.text, fontSize: 24, fontWeight: "900" },
  rating: { color: colors.textMuted, marginTop: 3 },
  price: { color: colors.accent, fontSize: 24, fontWeight: "900" },
  routeBox: { borderRadius: radii.md, backgroundColor: colors.surfaceSoft, padding: spacing.md, gap: spacing.sm },
  stopRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  stopText: { color: colors.text, fontSize: 16, fontWeight: "700" },
  routeLine: { height: 24, width: 2, backgroundColor: colors.border, marginLeft: 8 },
  actions: { flexDirection: "row", gap: spacing.sm },
  actionButton: {
    flex: 1,
    minHeight: 76,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
    gap: 6
  },
  actionText: { color: colors.text, fontWeight: "800" },
  spacer: { flex: 1 }
});
