import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Canvas, Circle, Path, Group, Skia } from '@shopify/react-native-skia';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { COLORS } from '../constants/colors';

const { width } = Dimensions.get('window');
const CENTER_X = width / 2;
const CENTER_Y = 200;
const NUCLEUS_RADIUS = 15;

interface BohrModelProps {
  electronShells: number[];
  atomicNumber: number;
}

export default function BohrModel({ electronShells, atomicNumber }: BohrModelProps) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 4000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const renderNucleus = () => {
    return (
      <Group>
        {/* Nucleus glow */}
        <Circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r={NUCLEUS_RADIUS + 5}
          color={COLORS.primary}
          opacity={0.3}
        />
        {/* Nucleus core */}
        <Circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r={NUCLEUS_RADIUS}
          color={COLORS.primary}
        />
      </Group>
    );
  };

  const renderElectronShells = () => {
    const shells = [];
    const baseRadius = 40;
    const radiusIncrement = 35;

    electronShells.forEach((electronCount, shellIndex) => {
      const shellRadius = baseRadius + shellIndex * radiusIncrement;

      // Orbital path
      const path = Skia.Path.Make();
      path.addCircle(CENTER_X, CENTER_Y, shellRadius);

      shells.push(
        <Path
          key={`shell-${shellIndex}`}
          path={path}
          style="stroke"
          strokeWidth={1}
          color={COLORS.border}
          opacity={0.5}
        />
      );

      // Electrons
      for (let i = 0; i < electronCount; i++) {
        const angle = ((2 * Math.PI) / electronCount) * i;
        const x = CENTER_X + shellRadius * Math.cos(angle);
        const y = CENTER_Y + shellRadius * Math.sin(angle);

        shells.push(
          <Group key={`electron-${shellIndex}-${i}`}>
            {/* Electron glow */}
            <Circle
              cx={x}
              cy={y}
              r={6}
              color={COLORS.accent}
              opacity={0.4}
            />
            {/* Electron */}
            <Circle
              cx={x}
              cy={y}
              r={4}
              color={COLORS.accent}
            />
          </Group>
        );
      }
    });

    return shells;
  };

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas}>
        {renderElectronShells()}
        {renderNucleus()}
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    width: width,
    height: 400,
  },
});
