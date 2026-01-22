import React, { ReactNode } from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  ViewStyle,
  PressableStateCallbackType,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Colors, Shadows, BorderRadius } from '@/constants/Colors';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export default function Card({ children, onPress, style }: CardProps) {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
    ],
  }));

  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.98);
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      scale.value = withSpring(1);
      translateY.value = withSpring(-2);
    }
  };

  const getCardStyle = (pressed: boolean): ViewStyle => ({
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: 24,
    ...(pressed ? Shadows.md : Shadows.sm),
  });

  const CardContent = (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }: PressableStateCallbackType) => [
          getCardStyle(pressed),
          animatedStyle,
        ]}
      >
        {CardContent}
      </AnimatedPressable>
    );
  }

  return (
    <View style={[getCardStyle(false), style]}>
      {CardContent}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // Additional container styles if needed
  },
});
