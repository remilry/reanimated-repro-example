import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

export function AnimatedBox() {
  const offset = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(
    () => ({
      transform: [{ translateX: offset.value }],
    }),
    [offset],
  );

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, animatedStyle]} />
      <Pressable
        style={styles.button}
        onPress={() => {
          offset.value = withSpring(offset.value === 0 ? 80 : 0);
        }}
      >
        <Text style={styles.buttonText}>Toggle</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 16,
  },
  box: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#38bdf8",
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#1e293b",
  },
  buttonText: {
    color: "#f8fafc",
    fontWeight: "600",
  },
});
