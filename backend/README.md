# Online Examination System - Java Spring Boot Backend

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- VSCode with Java Extension Pack

## Setup Instructions

1. **Install Java Development Kit (JDK 17)**
   - Download from [Oracle](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html) or [OpenJDK](https://openjdk.org/projects/jdk/17/)
   - Set JAVA_HOME environment variable

2. **Install Maven**
   - Download from [Apache Maven](https://maven.apache.org/download.cgi)
   - Add Maven bin directory to PATH

3. **VSCode Extensions**
   - Install "Extension Pack for Java" from Microsoft
   - Install "Spring Boot Extension Pack"

## Running the Application

1. **Open in VSCode**
   ```bash
   cd backend
   code .
   ```

2. **Build the project**
   ```bash
   mvn clean install
   ```

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

   Or use VSCode's built-in run configuration:
   - Open `OnlineExaminationSystemApplication.java`
   - Click "Run" above the main method

4. **The API will be available at:** `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/validate` - Validate JWT token

### Exams
- `GET /api/exams` - Get available exams
- `GET /api/exams/{examId}` - Get exam by ID
- `POST /api/exams/submit` - Submit exam answers
- `GET /api/exams/results` - Get user's exam results

## Default Users

- **Student**: username: `student1`, password: `password`
- **Admin**: username: `admin`, password: `admin123`

## Project Structure

```
backend/
├── src/main/java/com/examination/
│   ├── OnlineExaminationSystemApplication.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   └── ExamController.java
│   ├── dto/
│   │   ├── LoginRequest.java
│   │   ├── LoginResponse.java
│   │   └── ExamSubmissionRequest.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Question.java
│   │   ├── Exam.java
│   │   ├── ExamResult.java
│   │   └── Answer.java
│   └── service/
│       ├── UserService.java
│       ├── ExamService.java
│       └── JwtService.java
├── src/main/resources/
│   └── application.properties
└── pom.xml
```

## Features

- JWT-based authentication
- RESTful API design
- In-memory data storage (no database required)
- CORS enabled for frontend integration
- Comprehensive exam management
- Result tracking and analysis
- Input validation
- Error handling

## Connecting Frontend

Update your React frontend's service files to call these endpoints:

```typescript
const API_BASE_URL = 'http://localhost:8080/api';

// Example API call
const response = await fetch(`${API_BASE_URL}/auth/login`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ username, password }),
});
```