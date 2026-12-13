import { StyleSheet, View } from "react-native";

export const DPad = () => {
  return (
    <View style={styles.dPadContainer}>
      <View style={styles.dPadCross}>
        <View style={[styles.dPadArm, styles.armTop]} />
        <View style={[styles.dPadArm, styles.armBottom]} />
        <View style={[styles.dPadArm, styles.armLeft]} />
        <View style={[styles.dPadArm, styles.armRight]} />
        <View style={styles.dPadCenter} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dPadContainer: {
    padding: 16,
  },
  dPadCross: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#444",
    borderWidth: 3,
    borderColor: "#666",
    position: "relative",
  },
  dPadArm: {
    position: "absolute",
    backgroundColor: "#2a2a2a",
  },
  armTop: {
    top: 0,
    left: "50%",
    width: 34,
    height: 56,
    transform: [{ translateX: -17 }],
    borderTopLeftRadius: 17,
    borderTopRightRadius: 17,
  },
  armBottom: {
    bottom: 0,
    left: "50%",
    width: 34,
    height: 56,
    transform: [{ translateX: -17 }],
    borderBottomLeftRadius: 17,
    borderBottomRightRadius: 17,
  },
  armLeft: {
    left: 0,
    top: "50%",
    width: 56,
    height: 34,
    transform: [{ translateY: -17 }],
    borderTopLeftRadius: 17,
    borderBottomLeftRadius: 17,
  },
  armRight: {
    right: 0,
    top: "50%",
    width: 56,
    height: 34,
    transform: [{ translateY: -17 }],
    borderTopRightRadius: 17,
    borderBottomRightRadius: 17,
  },
  dPadCenter: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#1a1a1a",
    transform: [{ translateX: -14 }, { translateY: -14 }],
  },
});
