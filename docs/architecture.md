# GramHealth AI: Architectural Design document
## Autonomous Rural Healthcare Intelligence Platform

GramHealth AI is designed to support rural communities, ASHA workers, ANMs, Primary Health Centres (PHCs), and district officials by providing continuous, proactive clinical intelligence. It uses a Google-native stack on Google Cloud Platform, utilizing Gemini 2.5 Pro, Google Agent Development Kit (ADK), and FastMCP servers.

---

## 1. System Topology & Flow Diagram

```
                              +---------------------------------------+
                              |         ASHA Workers / ANMs           |
                              |         Doctors / District Officers   |
                              +--------------------+------------------+
                                                   |
                                                   v
                                        [ React Client / App ]
                                                   |
                             +---------------------+---------------------+
                             | (HTTPS Requests)                          | (Secure WS Audio)
                             v                                           v
               +-------------+---------------+             +-------------+-------------+
               |      Vite + Express         |             |      Express WebSockets   |
               |  (Port 3000 / Cloud Run)    |             |  (Low Latency Audio Stream|
               +-------------+---------------+             +-------------+-------------+
                             |                                           |
         +-------------------+-------------------+                       |
         | (Python Backend Routing Target)       |                       v
         v                                       |               +-------+-------+
+--------+--------+      +-----------+           |               |   Gemini Live |
|  FastAPI App    +----->+  FastMCP  |           |               |  TTS / Translate|
|  (Port 8000)    |      |  Server   |           |               +-------+-------+
+--------+--------+      +-----+-----+           |                       |
         |                     |                 |                       |
         v                     v                 v                       |
+--------+--------+      +-----+-----+     +-----+-----+                 |
|  SQLAlchemy     |      | Local APIs|     | @google/  |<----------------+
|  PostgreSQL     |      | & Schemes |     | genai SDK |
+-----------------+      +-----------+     +-----------+
                                                 |
                                                 v
                                       +---------+---------+
                                       |   Google Vertex   |
                                       |     AI API        |
                                       +-------------------+
```

---

## 2. Multi-Agent Coordination (Google ADK)

GramHealth AI implements eight specialized agents. Each agent acts with its own system prompt and tools, coordinated by a central orchestrator.

1. **Health Screening Agent**: Performs symptom analysis, calculates triage severity (Mild, Moderate, Severe, Critical), and flags emergency situations.
2. **Medical Knowledge Agent**: Answers healthcare questions using WHO and national clinical guidelines, details vaccination schedules, and highlights health schemes.
3. **Maternal Care Agent**: Pregnancy tracker that schedules Antenatal Care (ANC) checkups, detects gestational high-risk flags, and issues nutritional directives.
4. **Child Health Agent**: Focuses on immunizations, developmental milestones, and tracking weight/height growth tracks to flag acute malnutrition.
5. **Chronic Disease Agent**: Manages diabetes and hypertension logging, visualizes trend patterns, and recommends lifestyle/diet adjustments.
6. **Medicine Recommendation Agent**: Recommends safe OTC formulations, checks for drug interactions, flags allergen risks, and locates nearest pharmacies.
7. **Emergency Response Agent**: Automatically recognizes life-threatening scenarios, dispatches simulated ambulances, and issues broadcast distress signals.
8. **Medical Record Agent**: Uses Gemini Vision to perform Optical Character Recognition (OCR) on lab reports, prescriptions, and immunizations, writing structured parameters into the patient profile.

---

## 3. Entity Relationship (ER) Diagram

The system employs a PostgreSQL database. Below is the Mermaid entity relationship diagram specifying key tables and indexes:

```mermaid
erDiagram
    USERS ||--o{ PATIENTS : "registers"
    USERS {
        uuid id PK
        string email UNIQUE
        string password_hash
        string name
        string role "Admin, Doctor, Nurse, ASHA Worker, ANM, Patient, District Officer"
        string phone
        string village
    }
    PATIENTS ||--o{ MEDICAL_RECORDS : "has"
    PATIENTS ||--o{ SYMPTOMS : "checks"
    PATIENTS ||--o{ APPOINTMENTS : "schedules"
    PATIENTS {
        uuid id PK
        string name
        int age
        string gender
        string village
        string blood_pressure
        string blood_sugar
        float weight
        float height
        text ai_summary
    }
    MEDICAL_RECORDS {
        uuid id PK
        uuid patient_id FK
        string record_type "Prescription, Lab Report, Vaccination Card, ANC Register, General"
        string summary
        jsonb extracted_data
        string image_url
        string status "Verified, Pending Review"
    }
    PREGNANCY ||--|| PATIENTS : "tracks"
    PREGNANCY {
        uuid id PK
        uuid patient_id FK
        date lmp
        date edd
        int gestational_weeks
        string risk_level "Low, Medium, High"
        int anc_visits_completed
        jsonb nutrition_plan
    }
    CHILDREN ||--|| PATIENTS : "tracks"
    CHILDREN {
        uuid id PK
        uuid patient_id FK
        float birth_weight
        jsonb immunization_status
        jsonb growth_metrics
    }
    EMERGENCY_CASES {
        uuid id PK
        string patient_name
        string village
        string symptoms
        string severity "Critical, Severe"
        string status "Dispatched, On Route, Resolved"
        string ambulance_id
        timestamp timestamp
    }
```

---

## 4. Google Cloud Platform Production Deployment Topology

The platform deploys containerized instances to Cloud Run, using managed services for scale, resilience, and security.

- **Cloud Run (Serverless App Hosting)**: Hosts the frontend Vite server and Python FastAPI container. Traffic maps directly through Global HTTP(S) Load Balancing.
- **Cloud SQL (PostgreSQL)**: Serves as the relational database. Enforces transaction locks and runs automated daily backups with IAM integration.
- **Vertex AI (Gemini 2.5 Pro & Gemini 3.5 Flash)**: Provides low-latency reasoning, structured JSON outputs, OCR scanning, and real-time speech translation.
- **Cloud Memorystore (Redis)**: Manages fast key-value storage for real-time WebSocket state management and Celery queue orchestration.
- **Secret Manager**: Securely stores private environment variables (e.g., `GEMINI_API_KEY`, DB passwords, SSL keys).
- **Cloud Logging & Monitoring (Stackdriver)**: Captures container console logs, user access traces, and clinical processing times for compliance logging.
