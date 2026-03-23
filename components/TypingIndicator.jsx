/**
 * TypingIndicator Component
 * Animated indicator showing that Aura is thinking/responding
 */

import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { TherapeuticColors, TherapeuticSpacing } from '../constants/therapeuticTheme';

/**
 * DotPulse - Single animated dot
 */
function DotPulse({ delay }) {
  const opacityAnim = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 400,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.4,
          duration: 400,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [opacityAnim, delay]);

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          opacity: opacityAnim,
        },
      ]}
    />
  );
}

/**
 * TypingIndicator - Beautiful thinking animation
 */
export default function TypingIndicator() {
  return (
    <View style={styles.container}>
      <View style={styles.dotsContainer}>
        <DotPulse delay={0} />
        <DotPulse delay={150} />
        <DotPulse delay={300} />
      </View>
      <Text style={styles.text}>Aura is thinking...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: TherapeuticSpacing['4'],
    paddingVertical: TherapeuticSpacing['3'],
    backgroundColor: TherapeuticColors.cream50,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: TherapeuticSpacing['2'],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: TherapeuticColors.lavender500,
  },
  text: {
    marginLeft: TherapeuticSpacing['3'],
    fontSize: 14,
    color: TherapeuticColors.neutral600,
    fontStyle: 'italic',
    fontWeight: '500',
  },
});
