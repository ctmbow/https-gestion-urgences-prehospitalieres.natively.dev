
import React, { useState } from "react";
import { Stack } from "expo-router";
import { FlatList, Pressable, StyleSheet, View, Text, Alert, Platform, ScrollView } from "react-native";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";

export default function HomeScreen() {
  const [activeAmbulances] = useState([
    { id: '1', name: 'Ambulance 01', status: 'available', location: 'Downtown', patients: 0 },
    { id: '2', name: 'Ambulance 02', status: 'en-route', location: 'Highway 101', patients: 1 },
    { id: '3', name: 'Ambulance 03', status: 'at-hospital', location: 'City Hospital', patients: 0 },
  ]);

  const [incidents] = useState([
    { id: '1', type: 'Cardiac', severity: 'critical', location: 'Main St', time: '2 min ago' },
    { id: '2', type: 'Trauma', severity: 'high', location: 'Oak Ave', time: '15 min ago' },
  ]);

  const renderAmbulanceCard = ({ item }: { item: typeof activeAmbulances[0] }) => {
    const statusColor = item.status === 'available' ? colors.success : item.status === 'en-route' ? colors.warning : colors.textSecondary;
    const statusLabel = item.status === 'available' ? 'Available' : item.status === 'en-route' ? 'En Route' : 'At Hospital';

    return (
      <View style={[styles.ambulanceCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
        <View style={styles.ambulanceHeader}>
          <View style={[styles.statusIndicator, { backgroundColor: statusColor }]} />
          <View style={styles.ambulanceInfo}>
            <Text style={[styles.ambulanceName, { color: colors.text }]}>{item.name}</Text>
            <Text style={[styles.ambulanceStatus, { color: colors.textSecondary }]}>{statusLabel}</Text>
          </View>
          <IconSymbol name="ambulance.fill" size={24} color={colors.primary} />
        </View>
        <View style={styles.ambulanceDetails}>
          <View style={styles.detailRow}>
            <IconSymbol name="location.fill" size={16} color={colors.textSecondary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>{item.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <IconSymbol name="person.fill" size={16} color={colors.textSecondary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>Patients: {item.patients}</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderIncidentCard = ({ item }: { item: typeof incidents[0] }) => {
    const severityColor = item.severity === 'critical' ? colors.error : item.severity === 'high' ? colors.warning : colors.accent;

    return (
      <View style={[styles.incidentCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
        <View style={[styles.severityBadge, { backgroundColor: severityColor }]}>
          <Text style={styles.severityText}>{item.severity.toUpperCase()}</Text>
        </View>
        <View style={styles.incidentContent}>
          <Text style={[styles.incidentType, { color: colors.text }]}>{item.type}</Text>
          <Text style={[styles.incidentLocation, { color: colors.textSecondary }]}>{item.location}</Text>
          <Text style={[styles.incidentTime, { color: colors.textSecondary }]}>{item.time}</Text>
        </View>
        <Pressable style={[styles.actionButton, { backgroundColor: colors.primary }]}>
          <IconSymbol name="arrow.right" size={16} color="white" />
        </Pressable>
      </View>
    );
  };

  const renderHeaderRight = () => (
    <Pressable
      onPress={() => Alert.alert("New Incident", "Create a new incident report")}
      style={styles.headerButtonContainer}
    >
      <IconSymbol name="plus" color={colors.primary} />
    </Pressable>
  );

  const renderHeaderLeft = () => (
    <Pressable
      onPress={() => Alert.alert("Settings", "Open settings")}
      style={styles.headerButtonContainer}
    >
      <IconSymbol name="gear" color={colors.primary} />
    </Pressable>
  );

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: "Medical Dispatch",
            headerRight: renderHeaderRight,
            headerLeft: renderHeaderLeft,
          }}
        />
      )}
      <ScrollView 
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={[
          styles.scrollContent,
          Platform.OS !== 'ios' && styles.scrollContentWithTabBar
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Ambulances</Text>
          <FlatList
            data={activeAmbulances}
            renderItem={renderAmbulanceCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            nestedScrollEnabled={false}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Incidents</Text>
          <FlatList
            data={incidents}
            renderItem={renderIncidentCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            nestedScrollEnabled={false}
          />
        </View>

        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
            <Text style={[styles.statNumber, { color: colors.primary }]}>3</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Active Units</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
            <Text style={[styles.statNumber, { color: colors.warning }]}>2</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Incidents</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
            <Text style={[styles.statNumber, { color: colors.success }]}>1</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Available</Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  scrollContentWithTabBar: {
    paddingBottom: 100,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  ambulanceCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  ambulanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  ambulanceInfo: {
    flex: 1,
  },
  ambulanceName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  ambulanceStatus: {
    fontSize: 12,
  },
  ambulanceDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 12,
  },
  incidentCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 12,
  },
  severityText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  incidentContent: {
    flex: 1,
  },
  incidentType: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  incidentLocation: {
    fontSize: 12,
    marginBottom: 4,
  },
  incidentTime: {
    fontSize: 11,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  headerButtonContainer: {
    padding: 6,
  },
});
