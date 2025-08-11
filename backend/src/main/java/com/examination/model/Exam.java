package com.examination.model;

import java.util.List;
import java.util.Objects;

public class Exam {
    private String id;
    private String title;
    private String description;
    private int duration; // in minutes
    private List<Question> questions;
    private int totalMarks;
    private int passingMarks;
    private boolean isActive;

    // Constructors
    public Exam() {}

    public Exam(String id, String title, String description, int duration, 
               List<Question> questions, int totalMarks, int passingMarks, boolean isActive) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.duration = duration;
        this.questions = questions;
        this.totalMarks = totalMarks;
        this.passingMarks = passingMarks;
        this.isActive = isActive;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getDuration() { return duration; }
    public void setDuration(int duration) { this.duration = duration; }

    public List<Question> getQuestions() { return questions; }
    public void setQuestions(List<Question> questions) { this.questions = questions; }

    public int getTotalMarks() { return totalMarks; }
    public void setTotalMarks(int totalMarks) { this.totalMarks = totalMarks; }

    public int getPassingMarks() { return passingMarks; }
    public void setPassingMarks(int passingMarks) { this.passingMarks = passingMarks; }

    public boolean isActive() { return isActive; }
    public void setActive(boolean active) { isActive = active; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Exam exam = (Exam) o;
        return Objects.equals(id, exam.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}