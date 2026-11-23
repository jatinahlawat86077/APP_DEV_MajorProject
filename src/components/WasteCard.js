import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { WASTE_IMAGES } from '../data/questions';

export default function WasteCard({ question }) {
  const photo = WASTE_IMAGES[question.id];

  return (
    <View style={[styles.card, { backgroundColor: question.bgColor }]}>
      {photo ? (
        <Image source={photo} style={styles.photo} resizeMode="cover" />
      ) : (
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>{question.emoji}</Text>
        </View>
      )}
      <View style={styles.labelBadge}>
        <Text style={styles.labelText}>{question.item}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 260,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  emojiContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 100,
  },
  labelBadge: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  labelText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
