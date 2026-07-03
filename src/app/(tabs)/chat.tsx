import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { messages } from "@/constants/mockData";
import { colors, radii, spacing, typography } from "@/constants/theme";

const quickReplies = ["I've arrived", "I'm in traffic", "OK"];

export default function ChatScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
        <View>
          <Text style={styles.name}>Maya Chen</Text>
          <Text style={styles.status}>Active ride chat</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.messages}>
        {messages.map((message) => {
          const isDriver = message.from === "driver";
          return (
            <View key={message.id} style={[styles.bubble, isDriver ? styles.driverBubble : styles.riderBubble]}>
              <Text style={[styles.messageText, isDriver ? styles.driverText : styles.riderText]}>{message.text}</Text>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.quickReplies}>
        {quickReplies.map((reply) => (
          <Pressable key={reply} style={styles.replyPill}>
            <Text style={styles.replyText}>{reply}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.composer}>
        <TextInput placeholder="Message passenger" placeholderTextColor={colors.textFaint} style={styles.input} />
        <Pressable style={styles.sendButton}>
          <Ionicons name="send" size={18} color={colors.background} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.md },
  header: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingBottom: spacing.md },
  name: { color: colors.text, fontSize: typography.heading, fontWeight: "900" },
  status: { color: colors.textMuted, fontSize: typography.label, marginTop: 2 },
  messages: { flexGrow: 1, justifyContent: "flex-end", gap: spacing.md, paddingVertical: spacing.md },
  bubble: { maxWidth: "82%", borderRadius: 22, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  riderBubble: { alignSelf: "flex-start", backgroundColor: colors.surfaceSoft, borderBottomLeftRadius: 8 },
  driverBubble: { alignSelf: "flex-end", backgroundColor: colors.accent, borderBottomRightRadius: 8 },
  messageText: { fontSize: typography.body, lineHeight: 22, fontWeight: "600" },
  riderText: { color: colors.text },
  driverText: { color: colors.background },
  quickReplies: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.md },
  replyPill: { borderRadius: radii.pill, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  replyText: { color: colors.text, fontWeight: "800" },
  composer: { minHeight: 58, borderRadius: radii.pill, backgroundColor: colors.surface, flexDirection: "row", alignItems: "center", paddingLeft: spacing.md, paddingRight: 6 },
  input: { flex: 1, color: colors.text, fontSize: typography.body },
  sendButton: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" }
});
