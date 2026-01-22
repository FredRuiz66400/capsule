import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { Link, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import Button from '@/components/ui/Button';
import FadeIn from '@/components/animations/FadeIn';

const { width } = Dimensions.get('window');

// Placeholder SVG as PNG or code would be better, but for now using a View with conditional render logic or similar
// Since we don't have the SVG asset file locally, we'll recreate the shape with Views or similar

export default function LandingScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <FadeIn delay={100}>
        <View style={styles.content}>
          <View style={styles.imageContainer}>
             {/* Abstract Wardrobe Illustration Placeholder */}
             <View style={styles.illustrationPlaceholder}>
                <View style={styles.hanger} />
                <View style={[styles.hanger, { marginTop: 10, width: 40 }]} />
             </View>
          </View>

          <Text style={styles.title}>Welcome to Capsule</Text>
          
          <Text style={styles.subtitle}>
            The sustainable way to wear better with less.
          </Text>

          <View style={styles.buttonContainer}>
            <Button 
              onPress={() => router.push('/(tabs)/scan')}
              fullWidth
            >
              Scan your first items
            </Button>

            <View style={styles.spacer} />

            <Button 
              variant="ghost" 
              onPress={() => router.push('/(tabs)/inventory')}
              fullWidth
            >
              Skip for now
            </Button>
          </View>
        </View>
      </FadeIn>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  imageContainer: {
    width: 280,
    height: 280,
    backgroundColor: Colors.beige,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  illustrationPlaceholder: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hanger: {
    width: 60,
    height: 20,
    borderTopWidth: 2,
    borderTopColor: Colors.sage.DEFAULT,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  title: {
    ...Typography.h1,
    color: Colors.black,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.bodyLarge,
    color: Colors.gray.dark,
    textAlign: 'center',
    marginBottom: Spacing.xxl + Spacing.md,
    maxWidth: 300,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 320,
  },
  spacer: {
    height: Spacing.md,
  },
});
