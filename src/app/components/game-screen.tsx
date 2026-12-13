import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DPad } from "./d-pad";
import { ActionButtons } from "./action-buttons";

export const GameScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screen} />
      <View style={styles.controls}>
        <DPad />
        <ActionButtons />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 20,
  },
  screen: {
    width: 380,
    height: 320,
    backgroundColor: "#000",
    borderWidth: 8,
    borderColor: "#333",
    borderRadius: 8,
    marginBottom: 30,
  },
  controls: {
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
  },
});
