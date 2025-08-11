package com.examination.model;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

public class ExamResult {
    private String id;
    private String examId;
    private String userId;
    private List<Answer> answers;
    private int score;
    private double percentage;
    private int timeSpent; // in minutes
    private LocalDateTime submittedAt;
    private boolean passed;

    // Constructors
    public ExamResult() {}

    public ExamResult(String id, String examId, String userId, List<Answer> answers,
                     int score, double percentage, int timeSpent, LocalDateTime submittedAt, boolean passed) {
        this.id = id;
        this.examId = examId;
        this.userId = userId;
        this.answers = answers;
        this.score = score;
        this.percentage = percentage;
        this.timeSpent = timeSpent;
        this.submittedAt = submittedAt;
        this.passed = passed;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getExamId() { return examId; }
    public void setExamId(String examId) { this.examId = examId; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public List<Answer> getAnswers() { return answers; }
    public void setAnswers(List<Answer> answers) { this.answers = answers; }

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public double getPercentage() { return percentage; }
    public void setPercentage(double percentage) { this.percentage = percentage; }

    public int getTimeSpent() { return timeSpent; }
    public void setTimeSpent(int timeSpent) { this.timeSpent = timeSpent; }

    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; }

    public boolean isPassed() { return passed; }
    public void setPassed(boolean passed) { this.passed = passed; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ExamResult that = (ExamResult) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}