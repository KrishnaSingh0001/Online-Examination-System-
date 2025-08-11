package com.examination.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.Map;

public class ExamSubmissionRequest {
    @NotBlank(message = "Exam ID is required")
    private String examId;
    
    @NotNull(message = "Answers are required")
    private Map<String, Integer> answers;
    
    @NotNull(message = "Time spent is required")
    private Integer timeSpent;

    // Constructors
    public ExamSubmissionRequest() {}

    public ExamSubmissionRequest(String examId, Map<String, Integer> answers, Integer timeSpent) {
        this.examId = examId;
        this.answers = answers;
        this.timeSpent = timeSpent;
    }

    // Getters and Setters
    public String getExamId() { return examId; }
    public void setExamId(String examId) { this.examId = examId; }

    public Map<String, Integer> getAnswers() { return answers; }
    public void setAnswers(Map<String, Integer> answers) { this.answers = answers; }

    public Integer getTimeSpent() { return timeSpent; }
    public void setTimeSpent(Integer timeSpent) { this.timeSpent = timeSpent; }
}