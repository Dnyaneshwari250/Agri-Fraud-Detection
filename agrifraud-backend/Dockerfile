FROM openjdk:17-jdk-slim

WORKDIR /app

# Copy Maven executable and pom.xml
COPY pom.xml .
COPY src ./src

# Build the application
RUN apt-get update && apt-get install -y maven && \
    mvn clean package -DskipTests && \
    apt-get remove -y maven && apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Copy the built jar
COPY target/*.jar app.jar

# Create a non-root user
RUN groupadd -r spring && useradd -r -g spring spring
USER spring

EXPOSE 8088

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
