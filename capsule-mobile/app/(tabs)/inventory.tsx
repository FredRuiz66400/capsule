import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, Shadows, BorderRadius } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import Card from '@/components/ui/Card';

const FILTERS = ["All", "Tops", "Bottoms", "Dresses", "Outerwear"];

// Mock data
const ITEMS = Array.from({ length: 12 }).map((_, i) => ({
  id: i.toString(),
  name: `Item ${i + 1}`,
  category: FILTERS[Math.floor(Math.random() * (FILTERS.length - 1)) + 1],
}));

export default function InventoryScreen() {
  const [activeFilter, setActiveFilter] = React.useState("All");

  const renderItem = ({ item }: { item: typeof ITEMS[0] }) => (
    <View style={styles.gridItem}>
      <Card onPress={() => {}} style={styles.card}>
        <View style={styles.imagePlaceholder} />
        <View style={styles.cardContent}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemCategory}>{item.category}</Text>
        </View>
      </Card>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Wardrobe</Text>
        <Text style={styles.subtitle}>{ITEMS.length} items</Text>
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContent}
        >
          {FILTERS.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.filterChip,
                activeFilter === filter && styles.filterChipActive,
              ]}
            >
              <Text 
                style={[
                  styles.filterText,
                  activeFilter === filter && styles.filterTextActive,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={ITEMS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  title: {
    ...Typography.h2,
    color: Colors.black,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.gray.dark,
    marginTop: 4,
  },
  filtersContainer: {
    height: 50,
    marginBottom: Spacing.sm,
  },
  filtersContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray.light,
    ...Shadows.sm,
  },
  filterChipActive: {
    backgroundColor: Colors.sage.DEFAULT,
    borderColor: Colors.sage.DEFAULT,
  },
  filterText: {
    ...Typography.small,
    color: Colors.gray.dark,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.white,
  },
  grid: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100, // Space for BottomTabBar
  },
  columnWrapper: {
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  gridItem: {
    flex: 1,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: Colors.beige,
  },
  cardContent: {
    padding: Spacing.sm,
  },
  itemName: {
    ...Typography.body,
    fontWeight: '500',
    color: Colors.black,
  },
  itemCategory: {
    ...Typography.small,
    color: Colors.gray.medium,
  },
});
