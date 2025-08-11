package com.examination.service;

import com.examination.model.*;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class ExamService {
    private final Map<String, Exam> exams = new HashMap<>();
    private final Map<String, List<ExamResult>> userResults = new HashMap<>();

    public ExamService() {
        initializeMockData();
    }

    private void initializeMockData() {
        // Create mock questions
        List<Question> questions = Arrays.asList(
            new Question("1", "What is the capital of France?", 
                Arrays.asList("London", "Berlin", "Paris", "Madrid"), 2, "Geography", Question.Difficulty.EASY),
            new Question("2", "Which programming language is known for 'Write Once, Run Anywhere'?", 
                Arrays.asList("Python", "Java", "C++", "JavaScript"), 1, "Programming", Question.Difficulty.MEDIUM),
            new Question("3", "What is the time complexity of binary search?", 
                Arrays.asList("O(n)", "O(log n)", "O(n²)", "O(1)"), 1, "Data Structures", Question.Difficulty.MEDIUM),
            new Question("4", "Which HTTP method is used to update a resource?", 
                Arrays.asList("GET", "POST", "PUT", "DELETE"), 2, "Web Development", Question.Difficulty.EASY),
            new Question("5", "What does SQL stand for?", 
                Arrays.asList("Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"), 
                0, "Database", Question.Difficulty.EASY)
        );

        // Create mock exam
        Exam exam = new Exam("1", "General Knowledge Quiz", 
            "Test your general knowledge across various topics", 30, questions, 50, 30, true);
        exams.put(exam.getId(), exam);
    }

    public List<Exam> getAvailableExams() {
        return exams.values().stream()
                .filter(Exam::isActive)
                .toList();
    }

    public Optional<Exam> getExamById(String examId) {
        return Optional.ofNullable(exams.get(examId));
    }

    public ExamResult submitExam(String examId, String userId, Map<String, Integer> answers, int timeSpent) {
        Exam exam = exams.get(examId);
        if (exam == null) {
            throw new RuntimeException("Exam not found");
        }

        List<Answer> examAnswers = new ArrayList<>();
        int correctAnswers = 0;

        for (Question question : exam.getQuestions()) {
            Integer selectedOption = answers.get(question.getId());
            boolean isCorrect = selectedOption != null && selectedOption == question.getCorrectAnswer();
            
            if (isCorrect) {
                correctAnswers++;
            }
            
            examAnswers.add(new Answer(question.getId(), selectedOption != null ? selectedOption : -1, isCorrect));
        }

        int score = (int) Math.round((double) correctAnswers / exam.getQuestions().size() * exam.getTotalMarks());
        double percentage = Math.round((double) score / exam.getTotalMarks() * 100);
        boolean passed = score >= exam.getPassingMarks();

        ExamResult result = new ExamResult(
            UUID.randomUUID().toString(),
            examId,
            userId,
            examAnswers,
            score,
            percentage,
            timeSpent,
            LocalDateTime.now(),
            passed
        );

        // Store result
        userResults.computeIfAbsent(userId, k -> new ArrayList<>()).add(result);

        return result;
    }

    public List<ExamResult> getUserResults(String userId) {
        return userResults.getOrDefault(userId, new ArrayList<>());
    }
}