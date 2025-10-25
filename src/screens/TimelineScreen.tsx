import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { COLORS, ELEMENT_COLORS } from '../constants/colors';
import { ELEMENTS } from '../data/elements';
import { RootStackParamList } from '../types/navigation';

type TimelineScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Timeline'
>;

type Props = {
  navigation: TimelineScreenNavigationProp;
};

export default function TimelineScreen({ navigation }: Props) {
  const sortedElements = [...ELEMENTS].sort(
    (a, b) => a.discovery.year - b.discovery.year
  );

  const groupedByEra = sortedElements.reduce((acc, element) => {
    const year = element.discovery.year;
    let era: string;

    if (year < 0) era = 'Ancient Times';
    else if (year < 1700) era = 'Pre-1700';
    else if (year < 1800) era = '1700s';
    else if (year < 1850) era = 'Early 1800s';
    else if (year < 1900) era = 'Late 1800s';
    else if (year < 1950) era = 'Early 1900s';
    else if (year < 2000) era = 'Late 1900s';
    else era = '21st Century';

    if (!acc[era]) acc[era] = [];
    acc[era].push(element);
    return acc;
  }, {} as Record<string, typeof ELEMENTS>);

  const eras = [
    'Ancient Times',
    'Pre-1700',
    '1700s',
    'Early 1800s',
    'Late 1800s',
    'Early 1900s',
    'Late 1900s',
    '21st Century',
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discovery Timeline</Text>
        <Text style={styles.subtitle}>
          Journey through the history of element discovery
        </Text>
      </View>

      {eras.map((era) => {
        const elements = groupedByEra[era];
        if (!elements) return null;

        return (
          <View key={era} style={styles.eraSection}>
            <View style={styles.eraHeader}>
              <View style={styles.eraLine} />
              <View style={styles.eraCircle} />
              <Text style={styles.eraTitle}>{era}</Text>
            </View>

            <View style={styles.elementsGrid}>
              {elements.map((element) => (
                <TouchableOpacity
                  key={element.atomicNumber}
                  style={[
                    styles.elementCard,
                    { backgroundColor: ELEMENT_COLORS[element.category] },
                  ]}
                  onPress={() =>
                    navigation.navigate('ElementDetail', {
                      elementId: element.atomicNumber,
                    })
                  }
                >
                  <Text style={styles.elementSymbol}>{element.symbol}</Text>
                  <Text style={styles.elementName}>{element.name}</Text>
                  <Text style={styles.elementYear}>{element.discovery.year > 0 ? element.discovery.year : 'Ancient'}</Text>
                  <Text style={styles.elementDiscoverer} numberOfLines={1}>
                    {element.discovery.discoverer.split(',')[0]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      })}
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  eraSection: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  eraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  eraLine: {
    width: 2,
    height: 40,
    backgroundColor: COLORS.primary,
    position: 'absolute',
    left: 9,
    top: -20,
  },
  eraCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    marginRight: 15,
  },
  eraTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  elementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingLeft: 35,
  },
  elementCard: {
    width: 100,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  elementSymbol: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.background,
    marginBottom: 4,
  },
  elementName: {
    fontSize: 11,
    color: COLORS.background,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  elementYear: {
    fontSize: 12,
    color: COLORS.background,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  elementDiscoverer: {
    fontSize: 9,
    color: COLORS.background,
    textAlign: 'center',
  },
});
