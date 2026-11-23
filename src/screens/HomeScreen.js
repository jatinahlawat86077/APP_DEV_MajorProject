import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { QUESTIONS, CATEGORIES } from '../data/questions';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1B5E20" />
      <View style={styles.container}>

        <View style={styles.hero}>
          <Text style={styles.earthEmoji}>🌍</Text>
          <Text style={styles.title}>Waste{'\n'}Segregation Quiz</Text>
          <Text style={styles.subtitle}>
            Learn to sort waste correctly and{'\n'}make our planet cleaner!
          </Text>
        </View>

        <View style={styles.categoriesRow}>
          {CATEGORIES.map(cat => (
            <View key={cat.id} style={[styles.catChip, { backgroundColor: cat.lightColor }]}>
              <Text style={styles.catIcon}>{cat.icon}</Text>
              <Text style={[styles.catName, { color: cat.color }]}>{cat.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoNum}>{QUESTIONS.length}</Text>
            <Text style={styles.infoLabel}>Questions</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoBox}>
            <Text style={styles.infoNum}>{CATEGORIES.length}</Text>
            <Text style={styles.infoLabel}>Categories</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoBox}>
            <Text style={styles.infoNum}>~3</Text>
            <Text style={styles.infoLabel}>Minutes</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate('Quiz')}
          activeOpacity={0.85}
        >
          <Text style={styles.startBtnText}>Start Quiz  🚀</Text>
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          Identify each waste item and pick the right bin!
        </Text>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#1B5E20',
  },
  container: {
    flex: 1,
    backgroundColor: '#F9FBF9',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 20,
    alignItems: 'center',
  },
  hero: {
    alignItems: 'center',
    marginBottom: 28,
  },
  earthEmoji: {
    fontSize: 72,
    marginBottom: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1B5E20',
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  catIcon: {
    fontSize: 12,
  },
  catName: {
    fontSize: 12,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  infoBox: {
    flex: 1,
    alignItems: 'center',
  },
  infoNum: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1B5E20',
  },
  infoLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  infoDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#E0E0E0',
  },
  startBtn: {
    backgroundColor: '#2E7D32',
    paddingVertical: 18,
    paddingHorizontal: 56,
    borderRadius: 32,
    elevation: 4,
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    marginBottom: 16,
  },
  startBtnText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  footerNote: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
  },
});
