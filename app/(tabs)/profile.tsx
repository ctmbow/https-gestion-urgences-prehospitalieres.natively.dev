
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";

export default function ProfileScreen() {
  const [personnel] = useState({
    name: 'Dr. Sarah Johnson',
    role: 'Paramedic',
    license: 'PM-2024-001',
    phone: '+1 (555) 123-4567',
    email: 'sarah.johnson@ems.local',
    station: 'Downtown Station',
    certifications: ['ACLS', 'PALS', 'EMT-P'],
    experience: '8 years',
  });

  const [assignedAmbulance] = useState({
    id: 'AMB-01',
    type: 'Advanced Life Support',
    status: 'available',
    lastMaintenance: '2024-01-15',
  });

  const renderCertification = (cert: string) => (
    <View key={cert} style={[styles.certBadge, { backgroundColor: colors.secondary }]}>
      <Text style={styles.certText}>{cert}</Text>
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
        <View style={[styles.profileHeader, { backgroundColor: colors.card, borderColor: colors.grey }]}>
          <IconSymbol name="person.circle.fill" size={80} color={colors.primary} />
          <Text style={[styles.name, { color: colors.text }]}>{personnel.name}</Text>
          <Text style={[styles.role, { color: colors.textSecondary }]}>{personnel.role}</Text>
          <Text style={[styles.license, { color: colors.textSecondary }]}>License: {personnel.license}</Text>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.grey }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Contact Information</Text>
          <View style={styles.infoRow}>
            <IconSymbol name="phone.fill" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>{personnel.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <IconSymbol name="envelope.fill" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>{personnel.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <IconSymbol name="building.2.fill" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>{personnel.station}</Text>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.grey }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Professional Information</Text>
          <View style={styles.infoRow}>
            <IconSymbol name="briefcase.fill" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.text }]}>{personnel.experience} experience</Text>
          </View>
          <View style={styles.certContainer}>
            <Text style={[styles.certTitle, { color: colors.text }]}>Certifications</Text>
            <View style={styles.certList}>
              {personnel.certifications.map(renderCertification)}
            </View>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.grey }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Assigned Ambulance</Text>
          <View style={styles.ambulanceInfo}>
            <View style={styles.ambulanceHeader}>
              <IconSymbol name="ambulance.fill" size={24} color={colors.primary} />
              <View style={styles.ambulanceDetails}>
                <Text style={[styles.ambulanceId, { color: colors.text }]}>{assignedAmbulance.id}</Text>
                <Text style={[styles.ambulanceType, { color: colors.textSecondary }]}>{assignedAmbulance.type}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: colors.success }]}>
                <Text style={styles.statusText}>{assignedAmbulance.status}</Text>
              </View>
            </View>
            <View style={styles.maintenanceRow}>
              <IconSymbol name="wrench.and.screwdriver.fill" size={16} color={colors.textSecondary} />
              <Text style={[styles.maintenanceText, { color: colors.textSecondary }]}>Last maintenance: {assignedAmbulance.lastMaintenance}</Text>
            </View>
          </View>
        </View>

        <Pressable 
          style={[styles.actionButton, { backgroundColor: colors.error }]}
          onPress={() => Alert.alert("Logout", "Are you sure you want to logout?")}
        >
          <IconSymbol name="arrow.right.circle.fill" size={20} color="white" />
          <Text style={styles.actionButtonText}>Logout</Text>
        </Pressable>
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
  profileHeader: {
    alignItems: 'center',
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    gap: 8,
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  role: {
    fontSize: 14,
  },
  license: {
    fontSize: 12,
  },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    flex: 1,
  },
  certContainer: {
    marginTop: 12,
  },
  certTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  certList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  certBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  certText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  ambulanceInfo: {
    gap: 12,
  },
  ambulanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ambulanceDetails: {
    flex: 1,
  },
  ambulanceId: {
    fontSize: 14,
    fontWeight: '600',
  },
  ambulanceType: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  maintenanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  maintenanceText: {
    fontSize: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
