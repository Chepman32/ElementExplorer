import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { COLORS, ELEMENT_COLORS } from '../constants/colors';
import { getElementById } from '../data/elements';
import { RootStackParamList, MainTabParamList } from '../types/navigation';

type FavoritesScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Favorites'>,
  StackNavigationProp<RootStackParamList>
>;

type Props = {
  navigation: FavoritesScreenNavigationProp;
};

const FAVORITES_KEY = '@favorites';

export default function FavoritesScreen({ navigation }: Props) {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const removeFavorite = async (elementId: number) => {
    try {
      const updated = favorites.filter(id => id !== elementId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      setFavorites(updated);
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const favoriteElements = favorites
    .map(id => getElementById(id))
    .filter(Boolean);

  if (favoriteElements.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>⭐</Text>
          <Text style={styles.emptyTitle}>No Favorites Yet</Text>
          <Text style={styles.emptyText}>
            Long-press on any element in the periodic table to add it to your
            favorites!
          </Text>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => navigation.navigate('PeriodicTable')}
          >
            <Text style={styles.browseButtonText}>Browse Elements</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Favorites</Text>
        <Text style={styles.count}>
          {favoriteElements.length} element{favoriteElements.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <View style={styles.grid}>
        {favoriteElements.map((element) => (
          <View
            key={element!.atomicNumber}
            style={[
              styles.card,
              { backgroundColor: ELEMENT_COLORS[element!.category] },
            ]}
          >
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removeFavorite(element!.atomicNumber)}
            >
              <Text style={styles.removeButtonText}>×</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cardContent}
              onPress={() =>
                navigation.navigate('ElementDetail', {
                  elementId: element!.atomicNumber,
                })
              }
            >
              <Text style={styles.atomicNumber}>{element!.atomicNumber}</Text>
              <Text style={styles.symbol}>{element!.symbol}</Text>
              <Text style={styles.name}>{element!.name}</Text>
              <Text style={styles.mass}>
                {element!.physical.atomicMass.toFixed(2)} u
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.compareButton}
        onPress={() =>
          navigation.navigate('Comparison', { elementIds: favorites })
        }
      >
        <Text style={styles.compareButtonText}>
          Compare All Favorites
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    backgroundColor: COLORS.surface,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  count: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    gap: 10,
  },
  card: {
    width: '47%',
    borderRadius: 15,
    padding: 15,
    position: 'relative',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  removeButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  cardContent: {
    alignItems: 'center',
  },
  atomicNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.background,
    marginBottom: 8,
  },
  symbol: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.background,
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.background,
    marginBottom: 4,
  },
  mass: {
    fontSize: 12,
    color: COLORS.background,
  },
  compareButton: {
    backgroundColor: COLORS.primary,
    marginHorizontal: 20,
    marginVertical: 20,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  compareButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  browseButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  browseButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
