import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(360, width - 40);

export default function ProfessionalCard({
  image,
  title = 'Service Title',
  name = 'Provider Name',
  description = 'Short description about the service or product.',
  onPress = () => {},
}) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.container}>
      <View style={styles.card}>
        {/* Remote Image */}
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text numberOfLines={1} style={styles.title}>{title}</Text>
            <View style={styles.badge}><Text style={styles.badgeText}>Pro</Text></View>
          </View>

          <Text numberOfLines={1} style={styles.name}>{name}</Text>
          <Text numberOfLines={3} style={styles.description}>{description}</Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionText}>Message</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.primaryButton]}>
              <Text style={[styles.actionText, styles.primaryText]}>Book</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 12,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: CARD_WIDTH * 0.54,
  },
  content: {
    padding: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
    color: '#111827',
  },
  badge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  name: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 18,
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  primaryButton: {
    backgroundColor: '#111827',
    borderColor: '#111827',
    marginRight: 0,
    marginLeft: 8,
  },
  actionText: {
    fontWeight: '600',
    fontSize: 14,
    color: '#111827',
  },
  primaryText: {
    color: '#ffffff',
  },
});
