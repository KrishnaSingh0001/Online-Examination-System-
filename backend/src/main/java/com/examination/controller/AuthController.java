package com.examination.controller;

import com.examination.dto.LoginRequest;
import com.examination.dto.LoginResponse;
import com.examination.model.User;
import com.examination.service.JwtService;
import com.examination.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtService jwtService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest loginRequest) {
        Optional<User> userOptional = userService.findByUsername(loginRequest.getUsername());
        
        if (userOptional.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid username or password");
        }

        User user = userOptional.get();
        if (!userService.validatePassword(user, loginRequest.getPassword())) {
            return ResponseEntity.badRequest().body("Invalid username or password");
        }

        String token = jwtService.generateToken(user.getUsername());
        
        // Don't send password in response
        User userResponse = new User(user.getId(), user.getUsername(), user.getEmail(), null, user.getRole());
        
        return ResponseEntity.ok(new LoginResponse(token, userResponse));
    }

    @PostMapping("/validate")
    public ResponseEntity<?> validateToken(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest().body("Invalid token format");
        }

        String token = authHeader.substring(7);
        if (jwtService.validateToken(token)) {
            String username = jwtService.getUsernameFromToken(token);
            Optional<User> userOptional = userService.findByUsername(username);
            
            if (userOptional.isPresent()) {
                User user = userOptional.get();
                User userResponse = new User(user.getId(), user.getUsername(), user.getEmail(), null, user.getRole());
                return ResponseEntity.ok(userResponse);
            }
        }

        return ResponseEntity.badRequest().body("Invalid token");
    }
}