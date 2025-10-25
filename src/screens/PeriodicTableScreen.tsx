import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { COLORS, ELEMENT_COLORS } from '../constants/colors';
import { ELEMENTS } from '../data/elements';
import { RootStackParamList, MainTabParamList } from '../types/navigation';
import Slider from '@react-native-community/slider';

type PeriodicTableScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'PeriodicTable'>,
  StackNavigationProp<RootStackParamList>
>;

type Props = {
  navigation: PeriodicTableScreenNavigationProp;
};

const { width } = Dimensions.get('window');
const CELL_SIZE = (width - 40) / 18;

export default function PeriodicTableScreen({ navigation }: Props) {
  const [temperature, setTemperature] = useState(298); // Room temperature in Kelvin
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const getElementState = (element: typeof ELEMENTS[0], temp: number) => {
    if (!element.physical.meltingPoint || !element.physical.boilingPoint) {
      return element.physical.state;
    }
    if (temp < element.physical.meltingPoint) return 'solid';
    if (temp < element.physical.boilingPoint) return 'liquid';
    return 'gas';
  };

  const renderElement = (atomicNumber: number) => {
    const element = ELEMENTS.find(e => e.atomicNumber === atomicNumber);
    if (!element) return <View style={[styles.cell, styles.emptyCell]} />;

    const isFiltered = selectedCategory && element.category !== selectedCategory;
    const state = getElementState(element, temperature);
    const stateEmoji = state === 'solid' ? '🟦' : state === 'liquid' ? '💧' : '☁️';

    return (
      <TouchableOpacity
        key={element.atomicNumber}
        style={[
          styles.cell,
          {
            backgroundColor: ELEMENT_COLORS[element.category],
            opacity: isFiltered ? 0.3 : 1,
          },
        ]}
        onPress={() => navigation.navigate('ElementDetail', { elementId: element.atomicNumber })}
      >
        <Text style={styles.atomicNumber}>{element.atomicNumber}</Text>
        <Text style={styles.symbol}>{element.symbol}</Text>
        <Text style={styles.mass}>{element.physical.atomicMass.toFixed(2)}</Text>
        <Text style={styles.stateIndicator}>{stateEmoji}</Text>
      </TouchableOpacity>
    );
  };

  const renderPeriodicTable = () => {
    const table = [];

    // Period 1
    table.push(
      <View key="period-1" style={styles.row}>
        {renderElement(1)}
        {Array(16).fill(null).map((_, i) => (
          <View key={`empty-1-${i}`} style={[styles.cell, styles.emptyCell]} />
        ))}
        {renderElement(2)}
      </View>
    );

    // Period 2
    table.push(
      <View key="period-2" style={styles.row}>
        {[3, 4].map(n => renderElement(n))}
        {Array(10).fill(null).map((_, i) => (
          <View key={`empty-2-${i}`} style={[styles.cell, styles.emptyCell]} />
        ))}
        {[5, 6, 7, 8, 9, 10].map(n => renderElement(n))}
      </View>
    );

    // Period 3
    table.push(
      <View key="period-3" style={styles.row}>
        {[11, 12].map(n => renderElement(n))}
        {Array(10).fill(null).map((_, i) => (
          <View key={`empty-3-${i}`} style={[styles.cell, styles.emptyCell]} />
        ))}
        {[13, 14, 15, 16, 17, 18].map(n => renderElement(n))}
      </View>
    );

    // Periods 4-5
    for (let period = 4; period <= 5; period++) {
      const start = period === 4 ? 19 : 37;
      table.push(
        <View key={`period-${period}`} style={styles.row}>
          {Array.from({ length: 18 }, (_, i) => renderElement(start + i))}
        </View>
      );
    }

    // Period 6
    table.push(
      <View key="period-6" style={styles.row}>
        {[55, 56].map(n => renderElement(n))}
        <TouchableOpacity
          style={[styles.cell, { backgroundColor: ELEMENT_COLORS.lanthanide }]}
          onPress={() => {}}
        >
          <Text style={styles.symbol}>57-71</Text>
        </TouchableOpacity>
        {Array.from({ length: 15 }, (_, i) => renderElement(72 + i))}
      </View>
    );

    // Period 7
    table.push(
      <View key="period-7" style={styles.row}>
        {[87, 88].map(n => renderElement(n))}
        <TouchableOpacity
          style={[styles.cell, { backgroundColor: ELEMENT_COLORS.actinide }]}
          onPress={() => {}}
        >
          <Text style={styles.symbol}>89-103</Text>
        </TouchableOpacity>
        {Array.from({ length: 15 }, (_, i) => renderElement(104 + i))}
      </View>
    );

    // Lanthanides
    table.push(
      <View key="lanthanides" style={[styles.row, { marginTop: 20 }]}>
        <View style={[styles.cell, styles.emptyCell]} />
        {Array.from({ length: 15 }, (_, i) => renderElement(57 + i))}
      </View>
    );

    // Actinides
    table.push(
      <View key="actinides" style={styles.row}>
        <View style={[styles.cell, styles.emptyCell]} />
        {Array.from({ length: 15 }, (_, i) => renderElement(89 + i))}
      </View>
    );

    return table;
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} horizontal>
        <ScrollView>
          <View style={styles.tableContainer}>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Periodic Table of Elements</Text>
              <TouchableOpacity
                style={styles.quizButton}
                onPress={() => navigation.navigate('Quiz')}
              >
                <Text style={styles.quizButtonText}>Quiz 🎯</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.timelineButton}
                onPress={() => navigation.navigate('Timeline')}
              >
                <Text style={styles.timelineButtonText}>Timeline 📅</Text>
              </TouchableOpacity>
            </View>

            {/* Temperature Slider */}
            <View style={styles.temperatureControl}>
              <Text style={styles.temperatureLabel}>
                Temperature: {temperature}K ({(temperature - 273.15).toFixed(1)}°C)
              </Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={6000}
                value={temperature}
                onValueChange={setTemperature}
                minimumTrackTintColor={COLORS.primary}
                maximumTrackTintColor={COLORS.border}
              />
            </View>

            {/* Category Legend */}
            <ScrollView horizontal style={styles.legend}>
              {Object.entries(ELEMENT_COLORS).map(([category, color]) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.legendItem,
                    {
                      backgroundColor: color,
                      opacity: selectedCategory === category || !selectedCategory ? 1 : 0.3,
                    },
                  ]}
                  onPress={() => setSelectedCategory(
                    selectedCategory === category ? null : category
                  )}
                >
                  <Text style={styles.legendText}>
                    {category.replace(/-/g, ' ')}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {renderPeriodicTable()}
          </View>
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  tableContainer: {
    padding: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  quizButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 10,
  },
  quizButtonText: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  timelineButton: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  timelineButtonText: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  temperatureControl: {
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  temperatureLabel: {
    color: COLORS.text,
    fontSize: 14,
    marginBottom: 10,
    fontWeight: '600',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  legend: {
    marginBottom: 15,
  },
  legendItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
  },
  legendText: {
    color: COLORS.background,
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    margin: 1,
    borderRadius: 4,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyCell: {
    backgroundColor: 'transparent',
  },
  atomicNumber: {
    fontSize: 8,
    color: COLORS.background,
    fontWeight: 'bold',
  },
  symbol: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  mass: {
    fontSize: 7,
    color: COLORS.background,
  },
  stateIndicator: {
    fontSize: 6,
    marginTop: 1,
  },
});
