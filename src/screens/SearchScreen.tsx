import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { COLORS, ELEMENT_COLORS } from '../constants/colors';
import { searchElements, ELEMENTS, getElementsByCategory } from '../data/elements';
import { RootStackParamList, MainTabParamList } from '../types/navigation';
import { ElementCategory } from '../types/element';

type SearchScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Search'>,
  StackNavigationProp<RootStackParamList>
>;

type Props = {
  navigation: SearchScreenNavigationProp;
};

export default function SearchScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<ElementCategory | null>(null);
  const [filterState, setFilterState] = useState<string | null>(null);

  const filteredElements = React.useMemo(() => {
    let results = query ? searchElements(query) : ELEMENTS;

    if (filterCategory) {
      results = results.filter(el => el.category === filterCategory);
    }

    if (filterState) {
      results = results.filter(el => el.physical.state === filterState);
    }

    return results;
  }, [query, filterCategory, filterState]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or symbol..."
          placeholderTextColor={COLORS.textSecondary}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <ScrollView horizontal style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterChip,
            !filterCategory && styles.filterChipActive,
          ]}
          onPress={() => setFilterCategory(null)}
        >
          <Text style={styles.filterChipText}>All</Text>
        </TouchableOpacity>
        {Object.keys(ELEMENT_COLORS).map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterChip,
              { backgroundColor: ELEMENT_COLORS[category as ElementCategory] },
              filterCategory === category && styles.filterChipActive,
            ]}
            onPress={() => setFilterCategory(category as ElementCategory)}
          >
            <Text style={styles.filterChipText}>
              {category.replace(/-/g, ' ')}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView horizontal style={styles.stateFilter}>
        {['solid', 'liquid', 'gas'].map((state) => (
          <TouchableOpacity
            key={state}
            style={[
              styles.stateChip,
              filterState === state && styles.stateChipActive,
            ]}
            onPress={() => setFilterState(filterState === state ? null : state)}
          >
            <Text style={styles.stateChipText}>{state}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.resultsList}>
        <Text style={styles.resultsCount}>
          {filteredElements.length} element{filteredElements.length !== 1 ? 's' : ''} found
        </Text>
        {filteredElements.map((element) => (
          <TouchableOpacity
            key={element.atomicNumber}
            style={[
              styles.elementCard,
              { borderLeftColor: ELEMENT_COLORS[element.category], borderLeftWidth: 4 },
            ]}
            onPress={() =>
              navigation.navigate('ElementDetail', { elementId: element.atomicNumber })
            }
          >
            <View style={styles.elementHeader}>
              <Text style={styles.elementSymbol}>{element.symbol}</Text>
              <Text style={styles.elementNumber}>{element.atomicNumber}</Text>
            </View>
            <Text style={styles.elementName}>{element.name}</Text>
            <Text style={styles.elementCategory}>
              {element.category.replace(/-/g, ' ')}
            </Text>
            <Text style={styles.elementMass}>
              Atomic Mass: {element.physical.atomicMass.toFixed(3)} u
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchContainer: {
    padding: 15,
  },
  searchInput: {
    backgroundColor: COLORS.surface,
    color: COLORS.text,
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  filterContainer: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: COLORS.surface,
  },
  filterChipActive: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  stateFilter: {
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  stateChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: COLORS.card,
  },
  stateChipActive: {
    backgroundColor: COLORS.primary,
  },
  stateChipText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  resultsList: {
    flex: 1,
    paddingHorizontal: 15,
  },
  resultsCount: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 15,
  },
  elementCard: {
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  elementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  elementSymbol: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  elementNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  elementName: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  elementCategory: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textTransform: 'capitalize',
    marginBottom: 4,
  },
  elementMass: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});
