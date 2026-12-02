# Build stage: compile and package the application
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app

# Copy Maven Wrapper and project configuration
COPY mvnw .
COPY .mvn/ .mvn/
COPY pom.xml .

# Download dependencies using the Maven Wrapper
RUN ./mvnw -B -q dependency:go-offline

# Copy source code and build the application
COPY src ./src
RUN ./mvnw -B -q package -DskipTests

# Run stage: only the Java runtime and the jar
FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system --no-create-home app
COPY --from=build /app/target/*.jar app.jar
USER app
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
