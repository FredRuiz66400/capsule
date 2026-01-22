import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  PressableStateCallbackType,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Colors, Shadows, BorderRadius } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  children: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  disabled?: boolean;
}

export default function Button({
  children,
  onPress,
  variant = 'primary',
  fullWidth = false,
  disabled = false,
}: ButtonProps) {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
    ],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
    if (variant === 'primary') {
      translateY.value = withSpring(0);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    if (variant === 'primary') {
      translateY.value = withSpring(-2);
    }
  };

  const getButtonStyle = (pressed: boolean): ViewStyle => {
    const baseStyle: ViewStyle = {
      paddingHorizontal: 32,
      paddingVertical: 16,
      borderRadius: BorderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    };

    if (fullWidth) {
      baseStyle.width = '100%';
    }

    switch (variant) {
      case 'primary':
        return {
          ...baseStyle,
          backgroundColor: pressed ? Colors.sage.dark : Colors.sage.DEFAULT,
          ...Shadows.md,
        };
      case 'secondary':
        return {
          ...baseStyle,
          backgroundColor: pressed ? Colors.gray.light : Colors.beige,
          ...Shadows.sm,
        };
      case 'ghost':
        return {
          ...baseStyle,
          backgroundColor: pressed ? Colors.beige : 'transparent',
        };
      default:
        return baseStyle;
    }
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      ...Typography.body,
      fontWeight: '500',
    };

    switch (variant) {
      case 'primary':
        return { ...baseStyle, color: Colors.white };
      case 'secondary':
        return { ...baseStyle, color: Colors.black };
      case 'ghost':
        return { ...baseStyle, color: Colors.gray.dark };
      default:
        return baseStyle;
    }
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={({ pressed }: PressableStateCallbackType) => [
        getButtonStyle(pressed),
        animatedStyle,
        disabled && styles.disabled,
      ]}
    >
      <Text style={getTextStyle()}>{children}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
});
