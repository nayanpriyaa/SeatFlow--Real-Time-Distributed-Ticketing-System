# SeatFlow 

SeatFlow is a distributed real-time event ticket booking platform built using modern microservice architecture principles.

The platform supports:
- real-time seat synchronization
- distributed seat locking
- Kafka event-driven communication
- Redis-based locking
- WebSocket live updates
- organizer event management
- payment simulation
- scalable backend services

---

# Features

## Authentication & Roles
- User Signup/Login
- Organizer Signup/Login
- Role-based event management

---

## Real-Time Ticket Booking
- Real-time seat availability
- Distributed seat locking
- Multi-user synchronization
- Live booking updates

---

## WebSocket Integration
Built using:
- Spring WebSockets
- STOMP
- SockJS

Enables:
- instant seat lock updates
- live booking synchronization
- multi-user event coordination

---

## Redis Distributed Locking
Redis is used for:
- distributed seat locking
- temporary seat reservations
- preventing concurrent booking conflicts

Features:
- seat lock timeout handling
- race-condition prevention
- scalable lock management

---

## Kafka Event-Driven Architecture
Kafka powers asynchronous communication between services.

Booking Service publishes:
- booking confirmed events
- payment events
- seat booking events

Notification Service consumes:
- booking events
- notification events

---

## Payment Simulation
- simulated payment processing
- booking confirmation
- seat finalization after successful payment

---

## Dockerized Microservices
Fully containerized architecture using Docker Compose.

Includes:
- frontend
- backend booking service
- notification service
- Kafka
- Zookeeper
- PostgreSQL
- Redis

---

# Tech Stack

## Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- SockJS
- STOMP.js

---

## Backend
- Spring Boot
- Spring Data JPA
- Spring WebSockets
- Spring Kafka
- Spring Security
- PostgreSQL
- Redis
- Lombok

---

## Infrastructure & DevOps
- Docker
- Docker Compose
- Kafka
- Zookeeper
- Redis

---

# Distributed Systems Concepts Implemented

- Distributed seat locking
- Event-driven architecture
- Real-time synchronization
- WebSocket communication
- Asynchronous microservice communication
- Concurrent booking handling
- Redis distributed locking
- Kafka-based event streaming
- Scalable microservice design

---

# Project Structure

```bash
SeatFlow/
│
├── frontend/
│
├── backend/
│
├── notification-service/
│
├── docker-compose.yml
│
└── README.md

# Setup Instructions

## 1️Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/SeatFlow.git
```

---

## Start All Services

```bash
docker compose up --build
```

---

# Frontend

Runs on:

```bash
http://localhost:5173
```

---

# Backend API

Runs on:

```bash
http://localhost:8080
```

---

# WebSocket Endpoint

```bash
/ws
```

### Topic

```bash
/topic/seats
```

---

# Kafka Architecture

## Producer

Booking Service publishes:

- Booking Confirmed
- Payment Failed
- Seat Lock Events

---

## Consumer

Notification Service consumes:

- booking notifications
- payment notifications
- booking events

---

# Redis Locking Flow

```text
User selects seat
      ↓
Redis lock created
      ↓
Seat status becomes LOCKED
      ↓
WebSocket broadcasts update
      ↓
Other users instantly see locked seat
      ↓
Payment success
      ↓
Seat becomes BOOKED
      ↓
Kafka booking event emitted
      ↓
Notification service consumes event
```

---

# Core Functionalities

## Organizer

- Create Events
- Manage Events
- View Bookings

---

## User

- Explore Events
- Select Seats
- Real-time Booking
- Payment Simulation

---

# 📸 Screenshots

## Landing Page

<img width="1805" height="915" alt="image" src="https://github.com/user-attachments/assets/c35ba92a-7ce2-4a90-99cb-db1b813a79f7" />


---

## Real-Time Seat Selection

<img width="1762" height="889" alt="image" src="https://github.com/user-attachments/assets/f501edb8-154d-443f-999b-7e0a18d81c9c" />


---

## Organizer Dashboard

<img width="1755" height="909" alt="image" src="https://github.com/user-attachments/assets/e5240d40-150c-4516-9bb9-7b8cadf01a29" />


---

## Payment Flow

<img width="1557" height="815" alt="image" src="https://github.com/user-attachments/assets/c3fdcfe9-b2ef-40bb-bf27-5593d44aa65c" />


---

## Live WebSocket Sync

<img width="1909" height="869" alt="image" src="https://github.com/user-attachments/assets/a49b40bb-ff32-4f70-9c4a-2faa5a5153d0" />


---

# Future Improvements

- Razorpay / Stripe Integration
- Kubernetes Deployment
- Analytics Dashboard
- Notification Center
- Cloud Deployment Scaling

---

# Author

**Nayanpriya**  
Computer Science Engineering  
Manipal University Jaipur

---

# Support

If you like this project,  
consider giving it a star ⭐ on GitHub.
