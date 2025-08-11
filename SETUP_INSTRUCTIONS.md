# Complete Setup Instructions for Online Examination System

## Java Backend Setup (Local VSCode)

### 1. Prerequisites
- **Java 17+**: Download from [Oracle JDK](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html) or [OpenJDK](https://openjdk.org/projects/jdk/17/)
- **Maven 3.6+**: Download from [Apache Maven](https://maven.apache.org/download.cgi)
- **VSCode**: Download from [Visual Studio Code](https://code.visualstudio.com/)

### 2. VSCode Extensions (Required)
Install these extensions in VSCode:
- Extension Pack for Java (Microsoft)
- Spring Boot Extension Pack (VMware)
- REST Client (optional, for API testing)

### 3. Setup Steps

1. **Create project directory**
   ```bash
   mkdir online-examination-system
   cd online-examination-system
   ```

2. **Copy the backend folder** from the generated files to your local directory

3. **Open in VSCode**
   ```bash
   cd backend
   code .
   ```

4. **Build and run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

5. **Verify setup**
   - Backend runs on: http://localhost:8080
   - Test endpoint: http://localhost:8080/api/exams

## Frontend Setup (Current Environment)

The React frontend is already running in this environment. To connect it to your local Java backend:

1. **Update API endpoints** in the frontend service files
2. **Change base URL** from mock services to `http://localhost:8080/api`
3. **Add authentication headers** for JWT tokens

## Integration Steps

1. **Start Java backend** (localhost:8080)
2. **Update frontend services** to call Java APIs
3. **Test authentication flow**
4. **Verify exam functionality**

## Troubleshooting

- **Port conflicts**: Change server.port in application.properties
- **CORS issues**: Verify CORS configuration in application.properties
- **Java version**: Ensure Java 17+ is installed and JAVA_HOME is set
- **Maven issues**: Verify Maven is in PATH

The Java backend provides a complete REST API that the React frontend can consume, giving you a full-stack application running locally in VSCode.