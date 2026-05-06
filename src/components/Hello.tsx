import { StyleSheet, Text, View } from 'react-native';

type Props = {
  platform: string;
};

export function Hello({ platform }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello from {platform}</Text>
      <Text style={styles.subtitle}>
        Shared React Native component, rendered via Expo on native and Next.js (SWC) on web.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    borderRadius: 12,
    backgroundColor: '#0f172a',
    gap: 8,
  },
  title: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 16,
  },
});
