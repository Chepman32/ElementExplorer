import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { Canvas, Circle, Group } from '@shopify/react-native-skia';
import { COLORS } from '../constants/colors';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type SplashScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Splash'>;
};

export default function SplashScreen({ navigation }: SplashScreenProps) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);
  const rotation = useSharedValue(0);

  useEffect(() => {
    // Fade in and scale animation
    opacity.value = withTiming(1, { duration: 1000 });
    scale.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.exp) });

    // Rotation animation
    rotation.value = withRepeat(
      withTiming(360, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );

    // Navigate to main screen after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` },
      ],
    };
  });

  const logoStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas}>
        <Group>
          {/* Atomic particles orbiting */}
          <Circle cx={200} cy={200} r={5} color={COLORS.primary} />
          <Circle cx={220} cy={180} r={4} color={COLORS.accent} />
          <Circle cx={180} cy={180} r={4} color={COLORS.secondary} />
          <Circle cx={210} cy={220} r={3} color={COLORS.info} />
          <Circle cx={190} cy={220} r={3} color={COLORS.success} />
        </Group>
      </Canvas>

      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <Text style={styles.logo}>⚛️</Text>
        <Text style={styles.title}>ElementExplorer</Text>
        <Text style={styles.subtitle}>Discover the Periodic Table</Text>
      </Animated.View>

      <Animated.View style={[styles.particleContainer, animatedStyle]}>
        <View style={[styles.particle, { backgroundColor: COLORS.primary }]} />
        <View style={[styles.particle, { backgroundColor: COLORS.accent }]} />
        <View style={[styles.particle, { backgroundColor: COLORS.secondary }]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    position: 'absolute',
    width: 400,
    height: 400,
  },
  logoContainer: {
    alignItems: 'center',
    zIndex: 10,
  },
  logo: {
    fontSize: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  particleContainer: {
    position: 'absolute',
    width: 200,
    height: 200,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  particle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: 'absolute',
  },
});
