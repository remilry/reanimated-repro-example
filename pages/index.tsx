import { StyleSheet, View } from 'react-native';
import { AnimatedBox } from '@/components/AnimatedBox';
import { Hello } from '@/components/Hello';
import { ScrollDemo } from '@/components/ScrollDemo';

export default function Home() {
  return (
    <View style={styles.root}>
      <Hello platform="Next.js (SWC) on web" />
      <AnimatedBox />
      <ScrollDemo />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    minHeight: '100vh' as unknown as number,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 24,
  },
});
