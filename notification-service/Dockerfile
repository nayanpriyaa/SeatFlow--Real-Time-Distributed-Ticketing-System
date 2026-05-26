FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY . .

RUN chmod +x gradlew

ENV GRADLE_OPTS="-Dhttps.protocols=TLSv1.2"

RUN ./gradlew build -x test --no-daemon

EXPOSE 8081

CMD ["java", "-jar", "build/libs/notification-service-0.0.1-SNAPSHOT.jar"]