
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";
import { usePatients } from "@/contexts/PatientContext";
import { PatientTracking } from "@/types/patient";

export default function TrackingScreen() {
  const { tracking } = usePatients();
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'en-route':
        return colors.warning;
      case 'arrived':
        return colors.success;
      case 'delayed':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const renderTrackingCard = (patient: PatientTracking | any) => {
    const isSelected = selectedPatient === patient.id;

    return (
      <Pressable
        key={patient.id}
        onPress={() => setSelectedPatient(isSelected ? null : patient.id)}
        style={[
          styles.trackingCard,
          {
            backgroundColor: colors.card,
            borderColor: isSelected ? colors.primary : colors.grey,
            borderWidth: isSelected ? 2 : 1,
          },
        ]}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(patient.priority) }]} />
          <View style={styles.cardInfo}>
            <Text style={[styles.patientName, { color: colors.text }]}>{patient.name}</Text>
            <Text style={[styles.ambulanceLabel, { color: colors.textSecondary }]}>{patient.ambulance}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(patient.status) }]}>
            <Text style={styles.statusText}>EN ROUTE</Text>
          </View>
        </View>

        <View style={styles.mainMetrics}>
          <View style={styles.metricBox}>
            <IconSymbol name="location.fill" size={20} color={colors.primary} />
            <Text style={[styles.metricValue, { color: colors.text }]}>{patient.distance}</Text>
            <Text style={[styles.metricUnit, { color: colors.textSecondary }]}>km</Text>
          </View>

          <View style={styles.metricBox}>
            <IconSymbol name="clock.fill" size={20} color={colors.warning} />
            <Text style={[styles.metricValue, { color: colors.text }]}>{patient.eta}</Text>
            <Text style={[styles.metricUnit, { color: colors.textSecondary }]}>min</Text>
          </View>

          <View style={styles.metricBox}>
            <IconSymbol name="speedometer" size={20} color={colors.accent} />
            <Text style={[styles.metricValue, { color: colors.text }]}>{patient.speed}</Text>
            <Text style={[styles.metricUnit, { color: colors.textSecondary }]}>km/h</Text>
          </View>
        </View>

        {isSelected && (
          <View style={styles.expandedInfo}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <IconSymbol name="map.fill" size={14} color={colors.primary} />
                <View>
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Latitude</Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {patient.latitude.toFixed(4)}
                  </Text>
                </View>
              </View>
              <View style={styles.infoItem}>
                <IconSymbol name="map.fill" size={14} color={colors.primary} />
                <View>
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Longitude</Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {patient.longitude.toFixed(4)}
                  </Text>
                </View>
              </View>
            </View>

            <Pressable
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
              onPress={() => Alert.alert("Navigation", `Opening navigation to ${patient.name}`)}
            >
              <IconSymbol name="arrow.up.right" size={16} color="white" />
              <Text style={styles.actionButtonText}>Navigate</Text>
            </Pressable>
          </View>
        )}
      </Pressable>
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
          <Text style={[styles.screenTitle, { color: colors.text }]}>Real-time Tracking</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {tracking.length} ambulances en route
          </Text>
        </View>

        <View style={styles.summaryCards}>
          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
            <IconSymbol name="ambulance.fill" size={24} color={colors.primary} />
            <Text style={[styles.summaryValue, { color: colors.text }]}>{tracking.length}</Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Active Units</Text>
          </View>

          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
            <IconSymbol name="location.fill" size={24} color={colors.warning} />
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              {tracking.length > 0
                ? (tracking.reduce((sum, p) => sum + p.distance, 0) / tracking.length).toFixed(1)
                : "0"}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Avg Distance</Text>
          </View>

          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
            <IconSymbol name="clock.fill" size={24} color={colors.accent} />
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              {tracking.length > 0 ? Math.round(tracking.reduce((sum, p) => sum + p.eta, 0) / tracking.length) : "0"}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Avg ETA</Text>
          </View>
        </View>

        <View style={styles.trackingList}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Patient Locations</Text>
          {tracking.length > 0 ? (
            tracking.map((patient) => renderTrackingCard(patient))
          ) : (
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No patients being tracked</Text>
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
    marginBottom: 20,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  summaryCards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
  trackingList: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  trackingCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  priorityIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  ambulanceLabel: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  mainMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  metricBox: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 6,
  },
  metricUnit: {
    fontSize: 11,
    marginTop: 2,
  },
  expandedInfo: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.grey,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 10,
  },
  infoLabel: {
    fontSize: 11,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 8,
    paddingVertical: 10,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
  },
});
