import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';

export default function PremiumScreen() {
  const features = [
    { icon: '🎯', title: 'Advanced Quizzes', description: 'Access expert-level questions and custom quiz modes' },
    { icon: '⚛️', title: 'Detailed Isotopes', description: 'Complete isotope data with decay chains and applications' },
    { icon: '🧪', title: 'Compound Library', description: 'Explore common compounds and their properties' },
    { icon: '📊', title: 'Export Data', description: 'Export element data and comparison charts' },
    { icon: '🥽', title: 'AR Mode', description: 'View elements in augmented reality' },
    { icon: '📚', title: 'Study Guides', description: 'Curated learning materials and practice tests' },
    { icon: '🎨', title: 'Custom Themes', description: 'Personalize your periodic table appearance' },
    { icon: '🔔', title: 'Element News', description: 'Get updates on latest chemistry discoveries' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>⭐</Text>
        <Text style={styles.title}>ElementExplorer Premium</Text>
        <Text style={styles.subtitle}>
          Unlock the full potential of chemistry learning
        </Text>
      </View>

      <View style={styles.pricingCard}>
        <Text style={styles.pricingTitle}>Premium Access</Text>
        <View style={styles.pricingRow}>
          <Text style={styles.price}>$2.99</Text>
          <Text style={styles.pricePeriod}>/month</Text>
        </View>
        <Text style={styles.trialText}>7-day free trial</Text>
      </View>

      <View style={styles.featuresContainer}>
        <Text style={styles.sectionTitle}>Premium Features</Text>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <Text style={styles.featureIcon}>{feature.icon}</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>
                {feature.description}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.benefitsContainer}>
        <Text style={styles.sectionTitle}>Why Go Premium?</Text>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitIcon}>✓</Text>
          <Text style={styles.benefitText}>
            Support ongoing development and new features
          </Text>
        </View>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitIcon}>✓</Text>
          <Text style={styles.benefitText}>
            Ad-free experience across all screens
          </Text>
        </View>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitIcon}>✓</Text>
          <Text style={styles.benefitText}>
            Priority customer support and feature requests
          </Text>
        </View>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitIcon}>✓</Text>
          <Text style={styles.benefitText}>
            Access to exclusive educational content
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.subscribeButton}>
        <Text style={styles.subscribeButtonText}>Start Free Trial</Text>
      </TouchableOpacity>

      <Text style={styles.disclaimer}>
        Subscription automatically renews unless cancelled 24 hours before the
        end of the current period. Cancel anytime in your account settings.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: COLORS.surface,
  },
  headerIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  pricingCard: {
    backgroundColor: COLORS.primary,
    margin: 20,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  pricingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 15,
  },
  pricingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  price: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  pricePeriod: {
    fontSize: 18,
    color: COLORS.text,
    marginBottom: 10,
    marginLeft: 5,
  },
  trialText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '600',
  },
  featuresContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  featureIcon: {
    fontSize: 36,
    marginRight: 15,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  featureDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  benefitsContainer: {
    padding: 20,
    paddingTop: 0,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  benefitIcon: {
    fontSize: 24,
    color: COLORS.success,
    marginRight: 15,
    fontWeight: 'bold',
  },
  benefitText: {
    fontSize: 16,
    color: COLORS.text,
    flex: 1,
  },
  subscribeButton: {
    backgroundColor: COLORS.accent,
    marginHorizontal: 20,
    marginVertical: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  subscribeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  disclaimer: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 30,
    paddingBottom: 30,
    lineHeight: 18,
  },
});
