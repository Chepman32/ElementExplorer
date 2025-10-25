import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { COLORS, ELEMENT_COLORS } from '../constants/colors';
import { ELEMENTS } from '../data/elements';

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  element?: typeof ELEMENTS[0];
};

export default function QuizScreen() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  useEffect(() => {
    generateQuestions();
  }, []);

  const generateQuestions = () => {
    const newQuestions: QuizQuestion[] = [];
    const usedElements = new Set<number>();

    // Generate 10 random questions
    for (let i = 0; i < 10; i++) {
      let randomElement;
      do {
        randomElement = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
      } while (usedElements.has(randomElement.atomicNumber));
      usedElements.add(randomElement.atomicNumber);

      const questionType = Math.floor(Math.random() * 4);

      switch (questionType) {
        case 0: // Symbol identification
          newQuestions.push({
            question: `What is the symbol for ${randomElement.name}?`,
            options: generateSymbolOptions(randomElement.symbol),
            correctAnswer: randomElement.symbol,
            element: randomElement,
          });
          break;
        case 1: // Name identification
          newQuestions.push({
            question: `What element has the symbol "${randomElement.symbol}"?`,
            options: generateNameOptions(randomElement.name),
            correctAnswer: randomElement.name,
            element: randomElement,
          });
          break;
        case 2: // Atomic number
          newQuestions.push({
            question: `What is the atomic number of ${randomElement.name}?`,
            options: generateNumberOptions(randomElement.atomicNumber),
            correctAnswer: randomElement.atomicNumber.toString(),
            element: randomElement,
          });
          break;
        case 3: // Category
          newQuestions.push({
            question: `What category does ${randomElement.name} belong to?`,
            options: generateCategoryOptions(randomElement.category),
            correctAnswer: randomElement.category.replace(/-/g, ' '),
            element: randomElement,
          });
          break;
      }
    }

    setQuestions(newQuestions);
  };

  const generateSymbolOptions = (correct: string): string[] => {
    const options = [correct];
    while (options.length < 4) {
      const random = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)].symbol;
      if (!options.includes(random)) {
        options.push(random);
      }
    }
    return shuffleArray(options);
  };

  const generateNameOptions = (correct: string): string[] => {
    const options = [correct];
    while (options.length < 4) {
      const random = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)].name;
      if (!options.includes(random)) {
        options.push(random);
      }
    }
    return shuffleArray(options);
  };

  const generateNumberOptions = (correct: number): string[] => {
    const options = [correct.toString()];
    while (options.length < 4) {
      const random = (correct + Math.floor(Math.random() * 20) - 10).toString();
      if (!options.includes(random) && parseInt(random) > 0 && parseInt(random) <= 118) {
        options.push(random);
      }
    }
    return shuffleArray(options);
  };

  const generateCategoryOptions = (correct: string): string[] => {
    const categories = Object.keys(ELEMENT_COLORS);
    const options = [correct.replace(/-/g, ' ')];
    while (options.length < 4) {
      const random = categories[Math.floor(Math.random() * categories.length)].replace(/-/g, ' ');
      if (!options.includes(random)) {
        options.push(random);
      }
    }
    return shuffleArray(options);
  };

  const shuffleArray = (array: string[]): string[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    if (answer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    generateQuestions();
  };

  if (questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Generating quiz...</Text>
      </View>
    );
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.resultContainer}>
          <Text style={styles.resultTitle}>Quiz Complete!</Text>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreText}>Your Score</Text>
            <Text style={styles.scoreNumber}>
              {score} / {questions.length}
            </Text>
            <Text style={styles.percentageText}>{percentage.toFixed(0)}%</Text>
          </View>
          <Text style={styles.resultMessage}>
            {percentage >= 80
              ? '🎉 Excellent! You know your elements!'
              : percentage >= 60
              ? '👍 Good job! Keep studying!'
              : '📚 Keep learning! You\'ll do better next time!'}
          </Text>
          <TouchableOpacity style={styles.restartButton} onPress={restartQuiz}>
            <Text style={styles.restartButtonText}>Take Quiz Again</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  const question = questions[currentQuestion];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.questionCounter}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
        <Text style={styles.scoreLabel}>Score: {score}</Text>
      </View>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${((currentQuestion + 1) / questions.length) * 100}%` },
          ]}
        />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{question.question}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedAnswer === option &&
                  (option === question.correctAnswer
                    ? styles.correctOption
                    : styles.wrongOption),
              ]}
              onPress={() => !selectedAnswer && handleAnswer(option)}
              disabled={!!selectedAnswer}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedAnswer === option && styles.selectedOptionText,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedAnswer && (
          <View style={styles.feedbackContainer}>
            <Text
              style={[
                styles.feedbackText,
                selectedAnswer === question.correctAnswer
                  ? styles.correctFeedback
                  : styles.wrongFeedback,
              ]}
            >
              {selectedAnswer === question.correctAnswer
                ? '✓ Correct!'
                : `✗ Wrong! The correct answer is: ${question.correctAnswer}`}
            </Text>
            <TouchableOpacity style={styles.nextButton} onPress={nextQuestion}>
              <Text style={styles.nextButtonText}>
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: COLORS.surface,
  },
  questionCounter: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  scoreLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  progressBar: {
    height: 4,
    backgroundColor: COLORS.card,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  questionCard: {
    backgroundColor: COLORS.surface,
    padding: 25,
    borderRadius: 15,
    marginBottom: 30,
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  correctOption: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  wrongOption: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },
  optionText: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
    fontWeight: '600',
  },
  selectedOptionText: {
    color: '#FFFFFF',
  },
  feedbackContainer: {
    marginTop: 30,
  },
  feedbackText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  correctFeedback: {
    color: COLORS.success,
  },
  wrongFeedback: {
    color: COLORS.error,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  nextButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  resultTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 30,
  },
  scoreCard: {
    backgroundColor: COLORS.surface,
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 30,
  },
  scoreText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  percentageText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.accent,
  },
  resultMessage: {
    fontSize: 20,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 40,
  },
  restartButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 10,
  },
  restartButtonText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingText: {
    color: COLORS.text,
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
});
