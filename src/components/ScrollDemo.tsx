import { StyleSheet, Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const HEADER_HEIGHT = 120;
const COLLAPSED_HEIGHT = 56;
const ITEMS = Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`);

export function ScrollDemo() {
  const scrollY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler(
    {
      onScroll: (event) => {
        scrollY.value = event.contentOffset.y;
      },
    },
    [scrollY],
  );

  const headerStyle = useAnimatedStyle(
    () => ({
      height: interpolate(
        scrollY.value,
        [0, HEADER_HEIGHT - COLLAPSED_HEIGHT],
        [HEADER_HEIGHT, COLLAPSED_HEIGHT],
        "clamp",
      ),
      opacity: interpolate(
        scrollY.value,
        [0, HEADER_HEIGHT - COLLAPSED_HEIGHT],
        [1, 0.6],
        "clamp",
      ),
    }),
    [scrollY],
  );

  const titleStyle = useAnimatedStyle(
    () => ({
      transform: [
        {
          scale: interpolate(
            scrollY.value,
            [0, HEADER_HEIGHT - COLLAPSED_HEIGHT],
            [1, 0.75],
            "clamp",
          ),
        },
      ],
    }),
    [scrollY],
  );

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.header, headerStyle]}>
        <Animated.Text style={[styles.headerTitle, titleStyle]}>
          Scroll me
        </Animated.Text>
      </Animated.View>
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.content}
      >
        {ITEMS.map((label) => (
          <View key={label} style={styles.row}>
            <Text style={styles.rowText}>{label}</Text>
          </View>
        ))}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 320,
    height: 360,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#0f172a",
  },
  header: {
    backgroundColor: "#1e293b",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#f8fafc",
    fontSize: 24,
    fontWeight: "700",
  },
  content: {
    paddingVertical: 8,
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#334155",
  },
  rowText: {
    color: "#e2e8f0",
    fontSize: 16,
  },
});
