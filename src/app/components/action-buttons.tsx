import { StyleSheet, View, Pressable, Text } from "react-native";

type ActionButtonProps = {
  label: string;
  color: string;
};

const ActionButton = ({ label, color }: ActionButtonProps) => (
  <Pressable style={[styles.actionBtn, { backgroundColor: color }]}>
    <Text style={styles.actionText}>{label}</Text>
  </Pressable>
);

export const ActionButtons = () => {
  return (
    <View style={styles.actionButtonsContainer}>
      <ActionButton label="A" color="#b22222" />
      <ActionButton label="B" color="#2e8b57" />
    </View>
  );
};

const styles = StyleSheet.create({
  actionButtonsContainer: {
    padding: 14,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 14,
  },
  actionBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  actionText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
});
