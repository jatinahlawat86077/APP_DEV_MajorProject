import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { CATEGORIES } from '../data/questions';

function getGrade(score, total) {
  const pct = (score / total) * 100;
  if (pct === 100) return { label: 'Perfect!', emoji: '🏆', color: '#F9A825' };
  if (pct >= 80)   return { label: 'Excellent!', emoji: '🌟', color: '#43A047' };
  if (pct >= 60)   return { label: 'Good Job!', emoji: '👍', color: '#1E88E5' };
  if (pct >= 40)   return { label: 'Keep Trying!', emoji: '📚', color: '#FB8C00' };
  return             { label: 'Need Practice', emoji: '🌱', color: '#E53935' };
}

export default function ResultScreen({ navigation, route }) {
  const { answers, questions } = route.params;
  const score = answers.filter(a => a.isCorrect).length;
  const total = questions.length;
  const grade = getGrade(score, total);

  const categoryStats = CATEGORIES.map(cat => {
    const catQuestions = questions.filter(q => q.correctCategory === cat.id);
    const catAnswers = answers.filter(a => {
      const q = questions.find(q => q.id === a.questionId);
      return q && q.correctCategory === cat.id;
    });
    const correct = catAnswers.filter(a => a.isCorrect).length;
    return { ...cat, total: catQuestions.length, correct };
  }).filter(c => c.total > 0);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1B5E20" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Score Hero */}
        <View style={styles.hero}>
          <Text style={styles.gradeEmoji}>{grade.emoji}</Text>
          <Text style={[styles.gradeLabel, { color: grade.color }]}>{grade.label}</Text>
          <View style={styles.scoreBubble}>
            <Text style={styles.scoreNum}>{score}</Text>
            <Text style={styles.scoreTotal}>/ {total}</Text>
          </View>
          <Text style={styles.scoreCaption}>
            You answered {score} out of {total} questions correctly
          </Text>

          {/* Circle Progress */}
          <View style={styles.progressCircleWrap}>
            <View style={[styles.progressCircle, { borderColor: grade.color }]}>
              <Text style={[styles.progressPct, { color: grade.color }]}>
                {Math.round((score / total) * 100)}%
              </Text>
            </View>
          </View>
        </View>

        {/* Category Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category Breakdown</Text>
          {categoryStats.map(cat => (
            <View key={cat.id} style={styles.catRow}>
              <View style={[styles.catDot, { backgroundColor: cat.binColor }]} />
              <View style={styles.catInfo}>
                <Text style={styles.catRowName}>{cat.name}</Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: cat.total > 0 ? `${(cat.correct / cat.total) * 100}%` : '0%',
                        backgroundColor: cat.binColor,
                      },
                    ]}
                  />
                </View>
              </View>
              <Text style={[styles.catScore, { color: cat.color }]}>
                {cat.correct}/{cat.total}
              </Text>
            </View>
          ))}
        </View>

        {/* Per-Question Review */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Question Review</Text>
          {questions.map((q, i) => {
            const ans = answers.find(a => a.questionId === q.id);
            const correctCat = CATEGORIES.find(c => c.id === q.correctCategory);
            const selectedCat = ans ? CATEGORIES.find(c => c.id === ans.selected) : null;
            return (
              <View
                key={q.id}
                style={[
                  styles.reviewRow,
                  { backgroundColor: ans?.isCorrect ? '#E8F5E9' : '#FFEBEE' },
                ]}
              >
                <Text style={styles.reviewEmoji}>{q.emoji}</Text>
                <View style={styles.reviewInfo}>
                  <Text style={styles.reviewItem}>{q.item}</Text>
                  <Text style={styles.reviewCorrect}>
                    ✅ {correctCat?.name}
                  </Text>
                  {!ans?.isCorrect && selectedCat && (
                    <Text style={styles.reviewWrong}>
                      ❌ You chose: {selectedCat?.name}
                    </Text>
                  )}
                </View>
                <Text style={styles.reviewMark}>
                  {ans?.isCorrect ? '✅' : '❌'}
                </Text>
              </View>
            );
          })}
        </View>

        {/* CTA Buttons */}
        <TouchableOpacity
          style={styles.retryBtn}
          onPress={() => navigation.replace('Quiz')}
          activeOpacity={0.85}
        >
          <Text style={styles.retryBtnText}>Try Again  🔄</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => navigation.navigate('Home')}
          activeOpacity={0.85}
        >
          <Text style={styles.homeBtnText}>Back to Home  🏠</Text>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FBF9' },
  container: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  hero: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 28,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  gradeEmoji: {
    fontSize: 56,
    marginBottom: 6,
  },
  gradeLabel: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 10,
  },
  scoreBubble: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  scoreNum: {
    fontSize: 56,
    fontWeight: '900',
    color: '#1B5E20',
  },
  scoreTotal: {
    fontSize: 24,
    fontWeight: '600',
    color: '#888',
    marginLeft: 4,
  },
  scoreCaption: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  progressCircleWrap: {
    marginTop: 4,
  },
  progressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPct: {
    fontSize: 20,
    fontWeight: '800',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1B5E20',
    marginBottom: 14,
  },
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  catDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  catInfo: {
    flex: 1,
    gap: 4,
  },
  catRowName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  barTrack: {
    height: 6,
    backgroundColor: '#F0F0F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  catScore: {
    fontSize: 13,
    fontWeight: '700',
    minWidth: 30,
    textAlign: 'right',
  },
  reviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    gap: 10,
  },
  reviewEmoji: {
    fontSize: 28,
  },
  reviewInfo: {
    flex: 1,
  },
  reviewItem: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  reviewCorrect: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '500',
  },
  reviewWrong: {
    fontSize: 12,
    color: '#B71C1C',
    fontWeight: '500',
  },
  reviewMark: {
    fontSize: 20,
  },
  retryBtn: {
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  retryBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '800',
  },
  homeBtn: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2E7D32',
  },
  homeBtnText: {
    color: '#2E7D32',
    fontSize: 17,
    fontWeight: '700',
  },
});
