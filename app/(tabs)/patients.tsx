
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";
import { Patient } from "@/types/patient";
import { usePatients } from "@/contexts/PatientContext";

export default function PatientsScreen() {
  const { patients } = usePatients();
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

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

  const getConsciousnessColor = (consciousness: string) => {
    switch (consciousness) {
      case 'Alert':
        return colors.success;
      case 'Responsive':
        return colors.warning;
      case 'Confused':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const renderVitalSign = (label: string, value: string | number, unit: string, icon: string) => (
    <View style={styles.vitalItem}>
      <View style={styles.vitalHeader}>
        <IconSymbol name={icon as any} size={14} color={colors.primary} />
        <Text style={[styles.vitalLabel, { color: colors.textSecondary }]}>{label}</Text>
      </View>
      <Text style={[styles.vitalValue, { color: colors.text }]}>
        {value} {unit}
      </Text>
    </View>
  );

  const renderPatientCard = ({ item }: { item: Patient }) => {
    const isExpanded = expandedPatient === item.id;

    return (
      <View style={[styles.patientCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
        <Pressable
          onPress={() => setExpandedPatient(isExpanded ? null : item.id)}
          style={styles.patientHeader}
        >
          <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(item.priority) }]} />
          <View style={styles.patientInfo}>
            <Text style={[styles.patientName, { color: colors.text }]}>{item.name}</Text>
            <Text style={[styles.patientAge, { color: colors.textSecondary }]}>{item.age} years old</Text>
          </View>
          <IconSymbol
            name={isExpanded ? "chevron.up" : "chevron.down"}
            size={20}
            color={colors.primary}
          />
        </Pressable>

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

        {isExpanded && (
          <View style={styles.expandedContent}>
            <View style={styles.vitalSection}>
              <Text style={[styles.vitalSectionTitle, { color: colors.text }]}>Vital Signs</Text>

              <View style={styles.consciousnessRow}>
                <View style={styles.consciousnessItem}>
                  <View
                    style={[
                      styles.consciousnessIndicator,
                      { backgroundColor: getConsciousnessColor(item.vitals.consciousness) },
                    ]}
                  />
                  <View>
                    <Text style={[styles.vitalLabel, { color: colors.textSecondary }]}>
                      Consciousness
                    </Text>
                    <Text style={[styles.vitalValue, { color: colors.text }]}>
                      {item.vitals.consciousness}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.vitalsGrid}>
                {renderVitalSign('Heart Rate', item.vitals.heartRate, 'bpm', 'heart.fill')}
                {renderVitalSign('Blood Pressure', item.vitals.bloodPressure, 'mmHg', 'waveform.path.ecg')}
                {renderVitalSign('Respiratory Rate', item.vitals.respiratoryRate, 'breaths/min', 'lungs.fill')}
                {renderVitalSign('Glycemic Level', item.vitals.glycemicLevel, 'mg/dL', 'drop.fill')}
              </View>
            </View>

            <View style={styles.trackingSection}>
              <Text style={[styles.vitalSectionTitle, { color: colors.text }]}>Real-time Tracking</Text>
              <View style={styles.trackingRow}>
                <View style={styles.trackingItem}>
                  <IconSymbol name="location.fill" size={16} color={colors.primary} />
                  <View>
                    <Text style={[styles.trackingLabel, { color: colors.textSecondary }]}>Distance</Text>
                    <Text style={[styles.trackingValue, { color: colors.text }]}>
                      {item.vitals.distance} km
                    </Text>
                  </View>
                </View>
                <View style={styles.trackingItem}>
                  <IconSymbol name="clock.fill" size={16} color={colors.warning} />
                  <View>
                    <Text style={[styles.trackingLabel, { color: colors.textSecondary }]}>ETA</Text>
                    <Text style={[styles.trackingValue, { color: colors.text }]}>
                      {item.vitals.eta} min
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.contentContainer,
          Platform.OS !== 'ios' && styles.contentContainerWithTabBar,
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
          {patients.length > 0 ? (
            patients.map((patient) => renderPatientCard({ item: patient }))
          ) : (
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No patients available</Text>
          )}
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
  expandedContent: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.grey,
  },
  vitalSection: {
    marginBottom: 16,
  },
  vitalSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  consciousnessRow: {
    marginBottom: 12,
  },
  consciousnessItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  consciousnessIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  vitalItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 10,
  },
  vitalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  vitalLabel: {
    fontSize: 11,
  },
  vitalValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  trackingSection: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.grey,
  },
  trackingRow: {
    flexDirection: 'row',
    gap: 12,
  },
  trackingItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
  },
  trackingLabel: {
    fontSize: 11,
  },
  trackingValue: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
  },
});
