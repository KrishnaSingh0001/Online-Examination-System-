package com.examination.service;

import com.examination.model.User;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class UserService {
    private final Map<String, User> users = new HashMap<>();

    public UserService() {
        // Initialize with mock users
        User student = new User("1", "student1", "student1@example.com", "password", User.Role.STUDENT);
        User admin = new User("2", "admin", "admin@example.com", "admin123", User.Role.ADMIN);
        
        users.put(student.getUsername(), student);
        users.put(admin.getUsername(), admin);
    }

    public Optional<User> findByUsername(String username) {
        return Optional.ofNullable(users.get(username));
    }

    public boolean validatePassword(User user, String password) {
        return user.getPassword().equals(password);
    }

    public List<User> getAllUsers() {
        return new ArrayList<>(users.values());
    }

    public User saveUser(User user) {
        if (user.getId() == null) {
            user.setId(UUID.randomUUID().toString());
        }
        users.put(user.getUsername(), user);
        return user;
    }
}