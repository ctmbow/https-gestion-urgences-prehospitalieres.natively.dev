
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable, TextInput, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";

export default function CommunicationScreen() {
  const [messages] = useState([
    { id: '1', sender: 'Dispatch Center', message: 'New incident reported at Main St', time: '2 min ago', type: 'incoming' },
    { id: '2', sender: 'You', message: 'En route to location', time: '1 min ago', type: 'outgoing' },
    { id: '3', sender: 'Hospital', message: 'Prepare trauma bay 2', time: '30 sec ago', type: 'incoming' },
    { id: '4', sender: 'You', message: 'Patient vitals stable, ETA 5 minutes', time: 'now', type: 'outgoing' },
  ]);

  const [contacts] = useState([
    { id: '1', name: 'Dispatch Center', status: 'online', icon: 'radio.fill' },
    { id: '2', name: 'City Hospital', status: 'online', icon: 'building.2.fill' },
    { id: '3', name: 'Station Chief', status: 'online', icon: 'person.fill' },
  ]);

  const renderMessage = ({ item }: { item: typeof messages[0] }) => (
    <View style={[
      styles.messageContainer,
      item.type === 'outgoing' ? styles.outgoingMessage : styles.incomingMessage
    ]}>
      <View style={[
        styles.messageBubble,
        item.type === 'outgoing' 
          ? { backgroundColor: colors.primary }
          : { backgroundColor: colors.card, borderColor: colors.grey, borderWidth: 1 }
      ]}>
        <Text style={[
          styles.messageSender,
          item.type === 'outgoing' ? { color: 'white' } : { color: colors.text }
        ]}>
          {item.sender}
        </Text>
        <Text style={[
          styles.messageText,
          item.type === 'outgoing' ? { color: 'white' } : { color: colors.text }
        ]}>
          {item.message}
        </Text>
        <Text style={[
          styles.messageTime,
          item.type === 'outgoing' ? { color: 'rgba(255,255,255,0.7)' } : { color: colors.textSecondary }
        ]}>
          {item.time}
        </Text>
      </View>
    </View>
  );

  const renderContact = ({ item }: { item: typeof contacts[0] }) => (
    <Pressable style={[styles.contactCard, { backgroundColor: colors.card, borderColor: colors.grey }]}>
      <View style={styles.contactHeader}>
        <IconSymbol name={item.icon as any} size={24} color={colors.primary} />
        <View style={styles.contactInfo}>
          <Text style={[styles.contactName, { color: colors.text }]}>{item.name}</Text>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
            <Text style={[styles.statusText, { color: colors.textSecondary }]}>{item.status}</Text>
          </View>
        </View>
      </View>
      <Pressable style={[styles.callButton, { backgroundColor: colors.primary }]}>
        <IconSymbol name="phone.fill" size={16} color="white" />
      </Pressable>
    </Pressable>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.tabContainer}>
          <Pressable style={[styles.tab, styles.activeTab, { borderBottomColor: colors.primary }]}>
            <Text style={[styles.tabText, { color: colors.primary }]}>Messages</Text>
          </Pressable>
          <Pressable style={styles.tab}>
            <Text style={[styles.tabText, { color: colors.textSecondary }]}>Contacts</Text>
          </Pressable>
        </View>

        <ScrollView
          style={styles.messagesContainer}
          contentContainerStyle={[
            styles.messagesContent,
            Platform.OS !== 'ios' && styles.messagesContentWithTabBar
          ]}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => renderMessage({ item: msg }))}
        </ScrollView>

        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.grey }]}>
          <TextInput
            style={[styles.input, { color: colors.text, borderColor: colors.grey }]}
            placeholder="Type a message..."
            placeholderTextColor={colors.textSecondary}
          />
          <Pressable style={[styles.sendButton, { backgroundColor: colors.primary }]}>
            <IconSymbol name="arrow.up.circle.fill" size={24} color="white" />
          </Pressable>
        </View>
      </View>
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
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomWidth: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messagesContentWithTabBar: {
    paddingBottom: 100,
  },
  messageContainer: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  incomingMessage: {
    justifyContent: 'flex-start',
  },
  outgoingMessage: {
    justifyContent: 'flex-end',
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 12,
    padding: 12,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  messageSender: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 14,
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 11,
  },
  contactCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  contactHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    gap: 8,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    borderWidth: 1,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
