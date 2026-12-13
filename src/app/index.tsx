import { StyleSheet, Text, View, Pressable } from "react-native";
import { GameScreen } from "./components/game-screen";

export default function Index() {
  return (
    <View style={styles.container}>
      <GameScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});
