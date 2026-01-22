import React, { ReactNode, useEffect } from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
}

/**
 * FadeIn animation component
 * Replicates the web app's fadeIn animation
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 250,
}: FadeInProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(10);

  useEffect(() => {
    const timer = setTimeout(() => {
      opacity.value = withTiming(1, {
        duration,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
      });
      translateY.value = withTiming(0, {
        duration,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, duration]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
}
