# VSM AutoCare: Technology Stack & Implementation Directory

This document provides a detailed catalog of all technologies, frameworks, libraries, and utilities used in both the Frontend and Backend of the **Vehicle Service Management (VSM) AutoCare** platform, explaining their purpose, functionality, and directory locations.

---

## 1. Project Overview
**VSM AutoCare** is a microservice-based web application designed to manage automotive repair shops. It allows customers to register profile details, manage their garage, schedule repair appointments, and settle invoices online. Concurrently, it offers mechanics and service advisors dashboards to update repair progress, assign technicians, and track active bookings.

---

## 2. Frontend Technology Stack (React / Client-Side)

The frontend is a single-page application (SPA) built using React.

### Core Frameworks & Build Tools
*   **React (v19):**
    *   **Purpose:** Component-based UI library used to build the responsive user interface.
    *   **Where it is used:** Throughout the entire `Front_End/src/` folder (components, pages, context).
*   **Vite (v8):**
    *   **Purpose:** Build tool and local development server providing hot module replacement (HMR).
    *   **Where it is used:** Configuration file [vite.config.js](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/vite.config.js); manages compile targets in [package.json](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/package.json).

### Routing & State Management
*   **React Router DOM (v7):**
    *   **Purpose:** Declarative routing framework matching browser URL paths to page components.
    *   **Where it is used:** Declarations in [App.jsx](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/App.jsx); route guards in [ProtectedRoute.jsx](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/components/ProtectedRoute.jsx); hooks (`useNavigate`, `useLocation`) in `Login.jsx` and `Payment.jsx`.
*   **React Context API (AuthContext):**
    *   **Purpose:** Global application state management for credentials, roles, and profiles.
    *   **Where it is used:** [AuthContext.jsx](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/context/AuthContext.jsx) (exposes login, logout, and token check states to the rest of the application).

### Networking & Client Operations
*   **Axios:**
    *   **Purpose:** Promise-based HTTP client for API transactions with the Gateway.
    *   **Where it is used:** Configuration and authorization headers injection interceptors in [api.js](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/services/api.js); REST requests in `auth.service.js`, `appointment.service.js`, `customer.service.js`, `vehicle.service.js`, `payment.service.js`, and `notification.service.js`.
*   **Browser Web Storage (Session & Local Storage):**
    *   **Purpose:** Persistent cache.
        *   `sessionStorage` holds authentication tokens/roles so credentials remain active per-tab.
        *   `localStorage` acts as a client-side cache for paid appointments so status changes reflect instantly.
    *   **Where it is used:** [AuthContext.jsx](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/context/AuthContext.jsx) (session validation); [Dashboard.jsx](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/pages/Dashboard.jsx) and [Payment.jsx](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/pages/Payment.jsx) (local payment cache).

### Styling & Visual Icons
*   **Vanilla CSS:**
    *   **Purpose:** Custom style definitions, layout grids, scroll behaviors, animations, and glassmorphism.
    *   **Where it is used:** [index.css](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/index.css), [App.css](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/App.css), and custom `<style>` blocks in page files.
*   **Lucide React:**
    *   **Purpose:** Modern vector icons (e.g., `Car`, `Bell`, `KeyRound`, `LogOut`, `Settings`).
    *   **Where it is used:** Custom icon imports across [Navbar.jsx](file:///c:/Users/vaish/Downloads/vsm_Project/Front_End/src/components/Navbar.jsx) and almost all visual pages in `src/pages/`.

---

## 3. Backend Technology Stack (Spring Cloud Microservices)

The backend is composed of Spring Boot services registered dynamically in a service-discovery mesh.

### Service Mesh Infrastructure
*   **Spring Cloud Netflix Eureka Server:**
    *   **Purpose:** Registry for service discovery. Microservices register their ports so that they can communicate using logical names.
    *   **Where it is used:** Dedicated project [eureka-server](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/eureka-server) (enables `@EnableEurekaServer`); configzones in config properties files.
*   **Spring Cloud Config Server:**
    *   **Purpose:** Central repository for sharing configuration files (native filesystem mode).
    *   **Where it is used:** Dedicated project [config-server](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/config-server); source directory configs located in [config-repo](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/config-repo).
*   **Spring Cloud Gateway:**
    *   **Purpose:** Reverse proxy and security firewall.
    *   **Where it is used:** Dedicated project [api-gateway](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/api-gateway); routing configuration in [api-gateway.yml](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/config-repo/api-gateway.yml).

### Application Logic & Frameworks
*   **Spring Boot (Java 17+):**
    *   **Purpose:** Main application runtime engine for compiling services, processing REST annotations, and server execution (embedded Tomcat).
    *   **Where it is used:** Used as the parent boot loader in all microservice folders (`pom.xml` files).
*   **Spring Data JPA & Hibernate:**
    *   **Purpose:** Object-Relational Mapping (ORM) framework mapping Java objects to MySQL database tables.
    *   **Where it is used:** Entities, repositories, and transactional database services inside the package folders of `auth-service`, `customer-service`, `vehicle-service`, `appointment-service`, `billing-service`, and `notification-service`.
*   **MySQL Database Server:**
    *   **Purpose:** Persistent relational data store. Each service runs on a dedicated database to prevent database coupling:
        *   `auth_db`, `customer_db`, `vehicle_db`, `appointment_db`, `billing_db`, `notification_db`.
    *   **Where it is used:** Configured database credentials and URLs in `config-repo` configuration files.

### Security
*   **JSON Web Tokens (JWT) / `io.jsonwebtoken`:**
    *   **Purpose:** Stateless user authentication. Auth service generates a cryptographic token, and the API Gateway decodes/verifies it.
    *   **Where it is used:** Token generation in `auth-service`'s `JwtUtil.java`; token verification logic inside the API Gateway's [AuthenticationFilter.java](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/api-gateway/src/main/java/com/vehicle/service/gateway/filter/AuthenticationFilter.java).

### Event Streaming & Messaging
*   **Apache Kafka & Spring for Apache Kafka:**
    *   **Purpose:** Distributed publish-subscribe event broker for asynchronous, decoupled inter-service notifications.
    *   **Where it is used:**
        *   **Producers:** Dispatched in [AppointmentService.java](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/appointment-service/src/main/java/com/vehicle/service/appointment/service/AppointmentService.java) and [PaymentService.java](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/billing-service/src/main/java/com/vehicle/service/billing/service/PaymentService.java).
        *   **Consumer:** Handled asynchronously via `@KafkaListener` in [KafkaConsumerService.java](file:///c:/Users/vaish/Downloads/vsm_Project/vsm-main/vsm-main/notification-service/src/main/java/com/vehicle/service/notification/service/KafkaConsumerService.java).

---

## 4. Microservices Directory & Functionalities

This microservice mesh contains dedicated backend services that perform isolated parts of the vehicle service ecosystem:

### 1. **Auth Service (`auth-service` | Port 8081)**
*   **Use / Functionality:** User registration, password hashing/encryption, credentials verification, and cryptographic JWT issuance.
*   **How it works:** Persists user accounts in `auth_db`. Emits tokens containing claims (username, userId, role) when authentication succeeds. Exposes `/auth/register` and `/auth/login`.

### 2. **Customer Service (`customer-service` | Port 8082)**
*   **Use / Functionality:** Manages the customer's personal profile (name, phone, address).
*   **How it works:** Keeps profile records in `customer_db`. It isolates sensitive client data from security credentials in `auth-service` but links to them via a unique `user_id` identifier.

### 3. **Vehicle Service (`vehicle-service` | Port 8083)**
*   **Use / Functionality:** Garage inventory tracking (adding, deleting, listing customer cars).
*   **How it works:** Saves vehicle data (make, model, year, licensePlate) in `vehicle_db`, linking each vehicle to a customer profile via `customerId`.

### 4. **Appointment Service (`appointment-service` | Port 8084)**
*   **Use / Functionality:** System scheduler. Manages booking records, service statuses (PENDING, ASSIGNED, IN_PROGRESS, COMPLETED), and mechanic assignments.
*   **How it works:** Records details in `appointment_db`. Publishes event JSON strings to Kafka topic `notification-topic` when appointments are booked or completed.

### 5. **Billing/Payment Service (`billing-service` | Port 8085)**
*   **Use / Functionality:** Processes checkouts and writes payment receipts.
*   **How it works:** Saves records in `billing_db`. Publishes a message string to Kafka topic `notification-topic` on payment success.

### 6. **Notification Service (`notification-service` | Port 8086)**
*   **Use / Functionality:** Asynchronously logs alert events and serves them to customers.
*   **How it works:** Listens to Kafka's `notification-topic` asynchronously, extracts the target customer ID, and logs a message in `notification_db`. Exposes endpoints for the UI to read recent notifications.

