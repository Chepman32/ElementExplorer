import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { COLORS, ELEMENT_COLORS } from '../constants/colors';
import { getElementById, ELEMENTS } from '../data/elements';
import { RootStackParamList } from '../types/navigation';

type ComparisonScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Comparison'
>;
type ComparisonScreenRouteProp = RouteProp<RootStackParamList, 'Comparison'>;

type Props = {
  navigation: ComparisonScreenNavigationProp;
  route: ComparisonScreenRouteProp;
};

export default function ComparisonScreen({ navigation, route }: Props) {
  const [selectedElements, setSelectedElements] = useState<number[]>(
    route.params?.elementIds || []
  );

  const elements = selectedElements.map(id => getElementById(id)).filter(Boolean);

  const addElement = (id: number) => {
    if (!selectedElements.includes(id) && selectedElements.length < 4) {
      setSelectedElements([...selectedElements, id]);
    }
  };

  const removeElement = (id: number) => {
    setSelectedElements(selectedElements.filter(elId => elId !== id));
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Element Selector */}
        <View style={styles.selectorContainer}>
          <Text style={styles.sectionTitle}>
            Select Elements to Compare (max 4)
          </Text>
          <ScrollView horizontal style={styles.elementSelector}>
            {ELEMENTS.slice(0, 20).map((el) => (
              <TouchableOpacity
                key={el.atomicNumber}
                style={[
                  styles.selectorChip,
                  {
                    backgroundColor: selectedElements.includes(el.atomicNumber)
                      ? COLORS.primary
                      : ELEMENT_COLORS[el.category],
                  },
                ]}
                onPress={() =>
                  selectedElements.includes(el.atomicNumber)
                    ? removeElement(el.atomicNumber)
                    : addElement(el.atomicNumber)
                }
              >
                <Text style={styles.selectorSymbol}>{el.symbol}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Comparison Table */}
        {elements.length >= 2 ? (
          <ScrollView horizontal>
            <View style={styles.comparisonTable}>
              {/* Header Row */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.headerCell]}>
                  <Text style={styles.headerText}>Property</Text>
                </View>
                {elements.map((el) => (
                  <View
                    key={el!.atomicNumber}
                    style={[
                      styles.tableCell,
                      styles.headerCell,
                      { backgroundColor: ELEMENT_COLORS[el!.category] },
                    ]}
                  >
                    <Text style={styles.headerText}>{el!.symbol}</Text>
                    <Text style={styles.headerSubtext}>{el!.name}</Text>
                  </View>
                ))}
              </View>

              {/* Data Rows */}
              {renderComparisonRow('Atomic Number', elements.map(el => el!.atomicNumber.toString()))}
              {renderComparisonRow('Atomic Mass', elements.map(el => `${el!.physical.atomicMass.toFixed(2)} u`))}
              {renderComparisonRow('Category', elements.map(el => el!.category.replace(/-/g, ' ')))}
              {renderComparisonRow('Period', elements.map(el => el!.period.toString()))}
              {renderComparisonRow('Group', elements.map(el => el!.group.toString()))}
              {renderComparisonRow('State', elements.map(el => el!.physical.state))}
              {renderComparisonRow(
                'Density',
                elements.map(el => el!.physical.density ? `${el!.physical.density} g/cm³` : 'N/A')
              )}
              {renderComparisonRow(
                'Melting Point',
                elements.map(el => el!.physical.meltingPoint ? `${el!.physical.meltingPoint} K` : 'N/A')
              )}
              {renderComparisonRow(
                'Boiling Point',
                elements.map(el => el!.physical.boilingPoint ? `${el!.physical.boilingPoint} K` : 'N/A')
              )}
              {renderComparisonRow(
                'Electronegativity',
                elements.map(el => el!.chemical.electronegativity?.toString() || 'N/A')
              )}
              {renderComparisonRow(
                'Discovered',
                elements.map(el => el!.discovery.year.toString())
              )}
            </View>
          </ScrollView>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Select at least 2 elements to compare
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );

  function renderComparisonRow(label: string, values: string[]) {
    return (
      <View key={label} style={styles.tableRow}>
        <View style={[styles.tableCell, styles.labelCell]}>
          <Text style={styles.labelText}>{label}</Text>
        </View>
        {values.map((value, index) => (
          <View key={index} style={styles.tableCell}>
            <Text style={styles.valueText}>{value}</Text>
          </View>
        ))}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  selectorContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  elementSelector: {
    flexDirection: 'row',
  },
  selectorChip: {
    width: 60,
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  selectorSymbol: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  comparisonTable: {
    padding: 15,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableCell: {
    width: 120,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCell: {
    backgroundColor: COLORS.surface,
  },
  labelCell: {
    backgroundColor: COLORS.card,
    width: 150,
  },
  headerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  headerSubtext: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  labelText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  valueText: {
    fontSize: 13,
    color: COLORS.text,
    textAlign: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
