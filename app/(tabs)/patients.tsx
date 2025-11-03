
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";

export default function PatientsScreen() {
  const [patients] = useState([
    { id: '1', name: 'John Smith', age: 45, condition: 'Chest Pain', priority: 'high', ambulance: 'AMB-02' },
    { id: '2', name: 'Maria Garcia', age: 32, condition: 'Trauma', priority: 'critical', ambulance: 'AMB-01' },
    { id: '3', name: 'Robert Johnson', age: 68, condition: 'Stroke', priority: 'high', ambulance: 'AMB-03' },
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return colors.error;
      case 'high':
        return colors.warning;
      case 'medium':
        return colors.accent;
      default:
        return colors.textSecondary;
    }
  };

  const renderPatientCard = ({ item }: { item: typeof patients[0] }) => (
    <View style={[styles.patientCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
      <View style={styles.patientHeader}>
        <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(item.priority) }]} />
        <View style={styles.patientInfo}>
          <Text style={[styles.patientName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.patientAge, { color: colors.textSecondary }]}>{item.age} years old</Text>
        </View>
        <Pressable style={[styles.viewButton, { backgroundColor: colors.primary }]}>
          <IconSymbol name="arrow.right" size={16} color="white" />
        </Pressable>
      </View>
      <View style={styles.patientDetails}>
        <View style={styles.detailItem}>
          <IconSymbol name="heart.fill" size={14} color={colors.error} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>{item.condition}</Text>
        </View>
        <View style={styles.detailItem}>
          <IconSymbol name="ambulance.fill" size={14} color={colors.primary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>{item.ambulance}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.contentContainer,
          Platform.OS !== 'ios' && styles.contentContainerWithTabBar
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <Text style={[styles.screenTitle, { color: colors.text }]}>Patient Records</Text>
          <Pressable style={[styles.addButton, { backgroundColor: colors.primary }]}>
            <IconSymbol name="plus" size={20} color="white" />
          </Pressable>
        </View>

        <View style={styles.patientsContainer}>
          {patients.map((patient) => renderPatientCard({ item: patient }))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  contentContainerWithTabBar: {
    paddingBottom: 100,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  patientsContainer: {
    marginBottom: 16,
  },
  patientCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  patientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  priorityIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  patientAge: {
    fontSize: 12,
  },
  viewButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patientDetails: {
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 12,
  },
});
