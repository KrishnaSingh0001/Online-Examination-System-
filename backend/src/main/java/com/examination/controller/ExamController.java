package com.examination.controller;

import com.examination.dto.ExamSubmissionRequest;
import com.examination.model.Exam;
import com.examination.model.ExamResult;
import com.examination.service.ExamService;
import com.examination.service.JwtService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/exams")
@CrossOrigin(origins = "*")
public class ExamController {

    @Autowired
    private ExamService examService;

    @Autowired
    private JwtService jwtService;

    @GetMapping
    public ResponseEntity<List<Exam>> getAvailableExams() {
        List<Exam> exams = examService.getAvailableExams();
        return ResponseEntity.ok(exams);
    }

    @GetMapping("/{examId}")
    public ResponseEntity<?> getExamById(@PathVariable String examId) {
        Optional<Exam> exam = examService.getExamById(examId);
        if (exam.isPresent()) {
            return ResponseEntity.ok(exam.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/submit")
    public ResponseEntity<?> submitExam(
            @Valid @RequestBody ExamSubmissionRequest request,
            @RequestHeader("Authorization") String authHeader) {
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest().body("Invalid token format");
        }

        String token = authHeader.substring(7);
        if (!jwtService.validateToken(token)) {
            return ResponseEntity.badRequest().body("Invalid token");
        }

        String username = jwtService.getUsernameFromToken(token);
        
        try {
            ExamResult result = examService.submitExam(
                request.getExamId(), 
                username, 
                request.getAnswers(), 
                request.getTimeSpent()
            );
            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/results")
    public ResponseEntity<?> getUserResults(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest().body("Invalid token format");
        }

        String token = authHeader.substring(7);
        if (!jwtService.validateToken(token)) {
            return ResponseEntity.badRequest().body("Invalid token");
        }

        String username = jwtService.getUsernameFromToken(token);
        List<ExamResult> results = examService.getUserResults(username);
        
        return ResponseEntity.ok(results);
    }
}