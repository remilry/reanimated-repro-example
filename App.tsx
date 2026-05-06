import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { AnimatedBox } from '@/components/AnimatedBox';
import { Hello } from '@/components/Hello';
import { ScrollDemo } from '@/components/ScrollDemo';

export default function App() {
  return (
    <View style={styles.root}>
      <Hello platform="Expo (native)" />
      <AnimatedBox />
      <ScrollDemo />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 24,
  },
});
