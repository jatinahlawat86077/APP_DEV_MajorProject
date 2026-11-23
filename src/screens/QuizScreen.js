import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Animated,
  ScrollView,
} from 'react-native';
import WasteCard from '../components/WasteCard';
import { QUESTIONS, CATEGORIES } from '../data/questions';

export default function QuizScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const shakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const question = QUESTIONS[currentIndex];
  const correctCat = CATEGORIES.find(c => c.id === question.correctCategory);
  const progress = (currentIndex / QUESTIONS.length) * 100;

  const triggerFeedback = (isCorrect) => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();

    if (!isCorrect) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
  };

  const handleAnswer = (categoryId) => {
    if (showFeedback) return;
    const isCorrect = categoryId === question.correctCategory;
    setSelected(categoryId);
    setShowFeedback(true);
    triggerFeedback(isCorrect);
  };

  const handleNext = () => {
    const isCorrect = selected === question.correctCategory;
    const newAnswers = [...answers, { questionId: question.id, selected, isCorrect }];
    setAnswers(newAnswers);

    fadeAnim.setValue(0);
    setSelected(null);
    setShowFeedback(false);

    if (currentIndex + 1 >= QUESTIONS.length) {
      navigation.replace('Result', { answers: newAnswers, questions: QUESTIONS });
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const getButtonStyle = (categoryId) => {
    const cat = CATEGORIES.find(c => c.id === categoryId);
    if (!showFeedback) {
      return {
        bg: selected === categoryId ? cat.lightColor : '#fff',
        border: selected === categoryId ? cat.color : '#E0E0E0',
        textColor: cat.color,
      };
    }
    if (categoryId === question.correctCategory) {
      return { bg: '#E8F5E9', border: '#2E7D32', textColor: '#2E7D32' };
    }
    if (categoryId === selected && !( selected === question.correctCategory)) {
      return { bg: '#FFEBEE', border: '#B71C1C', textColor: '#B71C1C' };
    }
    return { bg: '#F5F5F5', border: '#E0E0E0', textColor: '#999' };
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FBF9" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.questionCount}>
            Question {currentIndex + 1} of {QUESTIONS.length}
          </Text>
          <Text style={styles.scoreText}>
            {answers.filter(a => a.isCorrect).length} correct
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        {/* Waste Card */}
        <Animated.View style={{ transform: [{ translateX: shakeAnim }], marginBottom: 24 }}>
          <WasteCard question={question} />
        </Animated.View>

        {/* Question */}
        <Text style={styles.questionText}>
          Where should this waste go?
        </Text>

        {/* Category Buttons */}
        <View style={styles.categoriesGrid}>
          {CATEGORIES.map(cat => {
            const btnStyle = getButtonStyle(cat.id);
            const isCorrectAndSelected = showFeedback && cat.id === question.correctCategory;
            const isWrongSelected = showFeedback && cat.id === selected && selected !== question.correctCategory;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.catButton,
                  {
                    backgroundColor: btnStyle.bg,
                    borderColor: btnStyle.border,
                  },
                ]}
                onPress={() => handleAnswer(cat.id)}
                activeOpacity={showFeedback ? 1 : 0.7}
                disabled={showFeedback}
              >
                <Text style={styles.catButtonEmoji}>
                  {isCorrectAndSelected ? '✅' : isWrongSelected ? '❌' : cat.icon}
                </Text>
                <Text style={[styles.catButtonText, { color: btnStyle.textColor }]}>
                  {cat.name}
                </Text>
                <Text style={[styles.catButtonDesc, { color: btnStyle.textColor, opacity: 0.7 }]}>
                  {cat.description}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Feedback Panel */}
        {showFeedback && (
          <Animated.View
            style={[
              styles.feedbackPanel,
              {
                opacity: fadeAnim,
                backgroundColor: selected === question.correctCategory
                  ? '#E8F5E9'
                  : '#FFEBEE',
                borderColor: selected === question.correctCategory
                  ? '#2E7D32'
                  : '#B71C1C',
              },
            ]}
          >
            <Text style={styles.feedbackTitle}>
              {selected === question.correctCategory ? '✅ Correct!' : '❌ Incorrect!'}
            </Text>
            {selected !== question.correctCategory && (
              <Text style={[styles.feedbackCorrect, { color: correctCat.color }]}>
                It goes in {correctCat.name} ({correctCat.icon})
              </Text>
            )}
            <Text style={styles.feedbackFact}>
              💡 {question.funFact}
            </Text>

            <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
              <Text style={styles.nextBtnText}>
                {currentIndex + 1 >= QUESTIONS.length ? 'See Results  🏆' : 'Next Question  →'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FBF9' },
  scroll: { flex: 1 },
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  questionCount: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  scoreText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '700',
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#43A047',
    borderRadius: 3,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B5E20',
    textAlign: 'center',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  catButton: {
    width: '48%',
    padding: 14,
    borderRadius: 16,
    borderWidth: 2,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  catButtonEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  catButtonText: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  catButtonDesc: {
    fontSize: 11,
    lineHeight: 15,
  },
  feedbackPanel: {
    borderRadius: 20,
    borderWidth: 2,
    padding: 18,
    marginTop: 4,
  },
  feedbackTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  feedbackCorrect: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  feedbackFact: {
    fontSize: 13,
    color: '#444',
    lineHeight: 20,
    marginBottom: 16,
  },
  nextBtn: {
    backgroundColor: '#2E7D32',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  nextBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
