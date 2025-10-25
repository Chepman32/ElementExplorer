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
import { RouteProp } from '@react-navigation/native';
import { COLORS, ELEMENT_COLORS } from '../constants/colors';
import { getElementById } from '../data/elements';
import { RootStackParamList } from '../types/navigation';
import BohrModel from '../components/BohrModel';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

type ElementDetailScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ElementDetail'
>;
type ElementDetailScreenRouteProp = RouteProp<RootStackParamList, 'ElementDetail'>;

type Props = {
  navigation: ElementDetailScreenNavigationProp;
  route: ElementDetailScreenRouteProp;
};

const { width } = Dimensions.get('window');

export default function ElementDetailScreen({ navigation, route }: Props) {
  const { elementId } = route.params;
  const element = getElementById(elementId);
  const scale = useSharedValue(1);
  const [activeTab, setActiveTab] = useState<'physical' | 'chemical' | 'history' | 'uses'>(
    'physical'
  );

  if (!element) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Element not found</Text>
      </View>
    );
  }

  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = e.scale;
    })
    .onEnd(() => {
      scale.value = withSpring(1);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const renderPhysicalProperties = () => (
    <View style={styles.propertiesContainer}>
      <PropertyRow label="Atomic Mass" value={`${element.physical.atomicMass} u`} />
      {element.physical.density && (
        <PropertyRow label="Density" value={`${element.physical.density} g/cm³`} />
      )}
      {element.physical.meltingPoint && (
        <PropertyRow
          label="Melting Point"
          value={`${element.physical.meltingPoint} K (${(
            element.physical.meltingPoint - 273.15
          ).toFixed(1)}°C)`}
        />
      )}
      {element.physical.boilingPoint && (
        <PropertyRow
          label="Boiling Point"
          value={`${element.physical.boilingPoint} K (${(
            element.physical.boilingPoint - 273.15
          ).toFixed(1)}°C)`}
        />
      )}
      {element.physical.atomicRadius && (
        <PropertyRow label="Atomic Radius" value={`${element.physical.atomicRadius} pm`} />
      )}
      {element.physical.crystalStructure && (
        <PropertyRow label="Crystal Structure" value={element.physical.crystalStructure} />
      )}
      <PropertyRow label="State at Room Temp" value={element.physical.state} />
    </View>
  );

  const renderChemicalProperties = () => (
    <View style={styles.propertiesContainer}>
      <PropertyRow
        label="Electron Configuration"
        value={element.chemical.electronConfiguration.notation}
      />
      <PropertyRow
        label="Electron Shells"
        value={element.chemical.electronConfiguration.shells.join(', ')}
      />
      {element.chemical.electronegativity && (
        <PropertyRow
          label="Electronegativity"
          value={element.chemical.electronegativity.toString()}
        />
      )}
      {element.chemical.ionizationEnergy && (
        <PropertyRow
          label="Ionization Energy"
          value={`${element.chemical.ionizationEnergy} kJ/mol`}
        />
      )}
      <PropertyRow
        label="Oxidation States"
        value={element.chemical.oxidationStates.join(', ')}
      />
      {element.chemical.electronAffinity && (
        <PropertyRow
          label="Electron Affinity"
          value={`${element.chemical.electronAffinity} kJ/mol`}
        />
      )}
    </View>
  );

  const renderHistory = () => (
    <View style={styles.propertiesContainer}>
      <PropertyRow label="Discoverer" value={element.discovery.discoverer} />
      <PropertyRow label="Year Discovered" value={element.discovery.year.toString()} />
      <PropertyRow label="Location" value={element.discovery.location} />
      <PropertyRow label="Etymology" value={element.discovery.etymology} />
      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionLabel}>About {element.name}</Text>
        <Text style={styles.descriptionText}>{element.description}</Text>
      </View>
    </View>
  );

  const renderUses = () => (
    <View style={styles.propertiesContainer}>
      <Text style={styles.sectionTitle}>Common Uses and Applications</Text>
      {element.uses.map((use, index) => (
        <View key={index} style={styles.useItem}>
          <Text style={styles.useBullet}>•</Text>
          <Text style={styles.useText}>{use}</Text>
        </View>
      ))}
      {element.isotopes.length > 0 && (
        <View style={styles.isotopesSection}>
          <Text style={styles.sectionTitle}>Isotopes</Text>
          {element.isotopes.map((isotope, index) => (
            <View key={index} style={styles.isotopeItem}>
              <Text style={styles.isotopeText}>
                {element.symbol}-{isotope.massNumber}
                {isotope.abundance && ` (${isotope.abundance}%)`}
                {isotope.halfLife && ` - Half-life: ${isotope.halfLife}`}
                {isotope.isRadioactive && ' ☢️'}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header Card */}
      <View
        style={[
          styles.headerCard,
          { backgroundColor: ELEMENT_COLORS[element.category] },
        ]}
      >
        <Text style={styles.atomicNumberLarge}>{element.atomicNumber}</Text>
        <Text style={styles.symbolLarge}>{element.symbol}</Text>
        <Text style={styles.nameLarge}>{element.name}</Text>
        <Text style={styles.categoryText}>
          {element.category.replace(/-/g, ' ').toUpperCase()}
        </Text>
        <View style={styles.headerInfo}>
          <Text style={styles.headerInfoText}>Period {element.period}</Text>
          <Text style={styles.headerInfoText}>Group {element.group}</Text>
        </View>
      </View>

      {/* 3D Bohr Model */}
      <View style={styles.modelContainer}>
        <Text style={styles.modelTitle}>Atomic Structure</Text>
        <GestureDetector gesture={pinchGesture}>
          <Animated.View style={animatedStyle}>
            <BohrModel
              electronShells={element.chemical.electronConfiguration.shells}
              atomicNumber={element.atomicNumber}
            />
          </Animated.View>
        </GestureDetector>
        <Text style={styles.modelHint}>Pinch to zoom</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        {(['physical', 'chemical', 'history', 'uses'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[styles.tabText, activeTab === tab && styles.activeTabText]}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        {activeTab === 'physical' && renderPhysicalProperties()}
        {activeTab === 'chemical' && renderChemicalProperties()}
        {activeTab === 'history' && renderHistory()}
        {activeTab === 'uses' && renderUses()}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            // Add to comparison
            navigation.navigate('Comparison', { elementIds: [element.atomicNumber] });
          }}
        >
          <Text style={styles.actionButtonText}>Compare</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.primaryButton]}
          onPress={() => {
            // Navigate to next element
            if (element.atomicNumber < 118) {
              navigation.push('ElementDetail', {
                elementId: element.atomicNumber + 1,
              });
            }
          }}
        >
          <Text style={styles.actionButtonText}>Next Element →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function PropertyRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.propertyRow}>
      <Text style={styles.propertyLabel}>{label}:</Text>
      <Text style={styles.propertyValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerCard: {
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  atomicNumberLarge: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  symbolLarge: {
    fontSize: 80,
    fontWeight: 'bold',
    color: COLORS.background,
    marginVertical: 10,
  },
  nameLarge: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.background,
    marginTop: 10,
    letterSpacing: 1,
  },
  headerInfo: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 20,
  },
  headerInfoText: {
    fontSize: 14,
    color: COLORS.background,
    fontWeight: '600',
  },
  modelContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  modelTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  modelHint: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginHorizontal: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  contentContainer: {
    padding: 20,
  },
  propertiesContainer: {
    gap: 15,
  },
  propertyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
  },
  propertyLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
    flex: 1,
  },
  propertyValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  descriptionContainer: {
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  descriptionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  useItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  useBullet: {
    fontSize: 18,
    color: COLORS.primary,
    marginRight: 10,
  },
  useText: {
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
  },
  isotopesSection: {
    marginTop: 20,
  },
  isotopeItem: {
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  isotopeText: {
    fontSize: 14,
    color: COLORS.text,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 20,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  actionButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: COLORS.error,
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
});
